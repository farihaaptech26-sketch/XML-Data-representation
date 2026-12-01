<?xml version="1.0" encoding="UTF-8"?>

<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    <xsl:template match="/">
        <html>
            <head>
                <link rel="stylesheet" href="student.css"/>
            </head>
            <body>
                <h1>Student Reports</h1>
                    <table border="1" cellpadding="3">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>City</th>
                            <th>Email</th>
                            <th>Course</th>
                            <th>Skills</th>
                             <th>Marks</th>
                              <th>EnrollmentDate</th>
                               <th>Status</th>
                        </tr>
                        <xsl:for-each select="students/student">
                            <xsl:sort select="personalInfo/name" order="ascending"/>
                            <tr>
                            <td>
                                <xsl:value-of select="@id"/>
                            </td>

                             <td>
                                <xsl:value-of select="personalInfo/name"/>
                            </td>

                             <td>
                                <xsl:value-of select="personalInfo/age"/>
                            </td>

                             <td>
                                <xsl:value-of select="personalInfo/gender"/>
                            </td>

                             <td>
                                <xsl:value-of select="personalInfo/city"/>
                            </td>

                             <td>
                                <xsl:value-of select="contact/email"/>
                            </td>

                             <td>
                                <xsl:value-of select="course"/>
                            </td>
                            
                            <td>
                                <xsl:for-each select="skills/skill">
                                <xsl:value-of select="."/>
                                    <xsl:if test = "position() != last()">
                                        <xsl:text>-</xsl:text>
                                    </xsl:if>
                                
                                </xsl:for-each>
                            </td>

                              <td>
                                <xsl:value-of select="marks"/>
                            </td>

                              <td>
                                <xsl:value-of select="enrollmentDate"/>
                            </td>

                            <td>
                                <xsl:value-of select="status"/>
                            </td>

                        </tr>
                        </xsl:for-each>
                        
                    </table>
            </body>
        </html>
    </xsl:template>
</xsl:stylesheet>