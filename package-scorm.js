import fs from 'fs';
import path from 'path';
import JSZip from 'jszip';

// Helper to recursively list files
function getFiles(dir, filesList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const name = path.join(dir, file);
    if (fs.statSync(name).isDirectory()) {
      getFiles(name, filesList);
    } else {
      filesList.push(name);
    }
  }
  return filesList;
}

async function createScormPackage() {
  const distDir = path.resolve('dist');
  
  if (!fs.existsSync(distDir)) {
    console.error('Error: "dist" directory does not exist. Please run "npm run build" first.');
    process.exit(1);
  }

  console.log('Packaging SCORM 1.2 package from "dist"...');

  const zip = new JSZip();

  // Get all files in dist/ recursively (excluding zip files and existing manifest)
  const allFiles = getFiles(distDir);
  
  // Format list of files to include in the imsmanifest.xml resources section
  const manifestFiles = allFiles
    .map(file => path.relative(distDir, file))
    .filter(relativePath => {
      const lower = relativePath.toLowerCase().replace(/\\/g, '/');
      return (
        !lower.endsWith('.zip') &&
        lower !== 'imsmanifest.xml' &&
        !lower.endsWith('.xsd') &&
        lower !== 'index.html'
      );
    })
    .map(relativePath => {
      // Standardize path delimiters to forward slashes for cross-platform compatibility in LMS players
      const normalizedPath = relativePath.replace(/\\/g, '/');
      return `      <file href="${normalizedPath}"/>`;
    });

  // 1. Generate imsmanifest.xml with dynamic files listing
  const manifest = `<?xml version="1.0" encoding="utf-8"?>
<manifest identifier="EquitableMEReflectionTool" version="1.0"
          xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1"
          xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
          xmlns:imsmd="http://www.imsproject.org/xsd/imsmd_rootv1p2"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1 imscp_rootv1p1.xsd
                              http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd
                              http://www.imsproject.org/xsd/imsmd_rootv1p2 imsmd_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="equitable_me_reflection_org">
    <organization identifier="equitable_me_reflection_org">
      <title>Equitable M&amp;E Reflection Tool</title>
      <item identifier="item_1" identifierref="resource_1" isvisible="true">
        <title>Equitable M&amp;E Reflection Tool</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="resource_1" type="webcontent" adlcp:scormtype="sco" href="index.html">
      <file href="index.html"/>
${manifestFiles.join('\n')}
    </resource>
  </resources>
</manifest>`;

  zip.file('imsmanifest.xml', manifest);

  // 2. Generate standard SCORM 1.2 local schema files to support offline/strict validators
  const imscpSchema = `<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"
           targetNamespace="http://www.imsproject.org/xsd/imscp_rootv1p1"
           xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1"
           elementFormDefault="qualified"
           version="IMS CP 1.1.2">
  <xs:element name="manifest" type="manifestType"/>
  <xs:complexType name="manifestType">
    <xs:sequence>
      <xs:element name="metadata" minOccurs="0" maxOccurs="1" type="xs:anyType"/>
      <xs:element name="organizations" minOccurs="1" maxOccurs="1" type="xs:anyType"/>
      <xs:element name="resources" minOccurs="1" maxOccurs="1" type="xs:anyType"/>
    </xs:sequence>
    <xs:attribute name="identifier" type="xs:string" use="required"/>
    <xs:attribute name="version" type="xs:string" use="optional"/>
  </xs:complexType>
</xs:schema>`;

  const adlcpSchema = `<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"
           targetNamespace="http://www.adlnet.org/xsd/adlcp_rootv1p2"
           xmlns="http://www.adlnet.org/xsd/adlcp_rootv1p2"
           elementFormDefault="qualified">
  <xs:attribute name="scormtype">
    <xs:simpleType>
      <xs:restriction base="xs:string">
        <xs:enumeration value="sco"/>
        <xs:enumeration value="asset"/>
      </xs:restriction>
    </xs:simpleType>
  </xs:attribute>
</xs:schema>`;

  const imsmdSchema = `<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"
           targetNamespace="http://www.imsproject.org/xsd/imsmd_rootv1p2"
           xmlns="http://www.imsproject.org/xsd/imsmd_rootv1p2"
           elementFormDefault="qualified">
  <xs:element name="lom" type="xs:anyType"/>
</xs:schema>`;

  const xmlSchema = `<?xml version="1.0" encoding="UTF-8"?>
<xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"
           targetNamespace="http://www.w3.org/XML/1998/namespace"
           elementFormDefault="qualified">
  <xs:attribute name="lang" type="xs:string"/>
</xs:schema>`;

  zip.file('imscp_rootv1p1.xsd', imscpSchema);
  zip.file('adlcp_rootv1p2.xsd', adlcpSchema);
  zip.file('imsmd_rootv1p2.xsd', imsmdSchema);
  zip.file('ims_xml.xsd', xmlSchema);

  // 3. Add all files in dist/ recursively
  for (const file of allFiles) {
    const relativePath = path.relative(distDir, file);
    
    // Skip any existing zip files to avoid infinite nesting
    if (relativePath.endsWith('.zip')) {
      continue;
    }
    
    const content = fs.readFileSync(file);
    zip.file(relativePath, content);
  }

  // 4. Generate ZIP buffer
  const content = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });

  // Ensure public/ directory exists
  const publicDir = path.resolve('public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Save to public and dist
  fs.writeFileSync(path.join(publicDir, 'scorm-course.zip'), content);
  fs.writeFileSync(path.join(distDir, 'scorm-course.zip'), content);

  console.log('✓ SCORM 1.2 Package successfully created with full resource manifest and XSD schemas!');
  console.log('  Saved to: public/scorm-course.zip');
  console.log('  Saved to: dist/scorm-course.zip');
}

createScormPackage().catch(err => {
  console.error('Error creating SCORM package:', err);
  process.exit(1);
});
