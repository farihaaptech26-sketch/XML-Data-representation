const studentData = `
    <students>
    <student id="STU001">
        <personalInfo>
            <name>Ali Ahmed</name>
            <age>22</age>
            <gender>Male</gender>
            <city>Karachi</city>
        </personalInfo>
        <contact>
            <email>ali@gmail.com</email>
        </contact>
        <course>Web Development</course>
        <skills>
            <skill>HTML</skill>
            <skill>CSS</skill>
            <skill>JavaScript</skill>
        </skills>
        <marks>85.5</marks>
        <enrollmentDate>2026-01-15</enrollmentDate>
        <status>Active</status>
    </student>

    <student id="STU002">
        <personalInfo>
            <name>Sara Khan</name>
            <age>21</age>
            <gender>Female</gender>
            <city>Lahore</city>
        </personalInfo>
        <contact>
            <email>sara@gmail.com</email>
        </contact>
        <course>Graphic Design</course>
        <skills>
            <skill>Photoshop</skill>
            <skill>Illustrator</skill>
            <skill>Canva</skill>
        </skills>
        <marks>92</marks>
        <enrollmentDate>2026-01-18</enrollmentDate>
        <status>Active</status>
    </student>

    <student id="STU003">
        <personalInfo>
            <name>Usman Ali</name>
            <age>24</age>
            <gender>Male</gender>
            <city>Islamabad</city>
        </personalInfo>
        <contact>
            <email>usman@gmail.com</email>
        </contact>
        <course>Computer Science</course>
        <skills>
            <skill>Python</skill>
            <skill>Java</skill>
            <skill>C++</skill>
        </skills>
        <marks>78.5</marks>
        <enrollmentDate>2026-02-01</enrollmentDate>
        <status>Active</status>
    </student>

    <student id="STU004">
        <personalInfo>
            <name>Ayesha Malik</name>
            <age>20</age>
            <gender>Female</gender>
            <city>Multan</city>
        </personalInfo>
        <contact>
            <email>ayesha@gmail.com</email>
        </contact>
        <course>Web Development</course>
        <skills>
            <skill>HTML</skill>
            <skill>Bootstrap</skill>
            <skill>JavaScript</skill>
        </skills>
        <marks>88</marks>
        <enrollmentDate>2026-02-10</enrollmentDate>
        <status>Active</status>
    </student>

    <student id="STU005">
        <personalInfo>
            <name>Hassan Raza</name>
            <age>25</age>
            <gender>Male</gender>
            <city>Hyderabad</city>
        </personalInfo>
        <contact>
            <email>hassan@gmail.com</email>
        </contact>
        <course>Graphic Design</course>
        <skills>
            <skill>Figma</skill>
            <skill>Photoshop</skill>
            <skill>UI Design</skill>
        </skills>
        <marks>73.5</marks>
        <enrollmentDate>2026-02-15</enrollmentDate>
        <status>Inactive</status>
    </student>

    <student id="STU006">
        <personalInfo>
            <name>Fatima Noor</name>
            <age>23</age>
            <gender>Female</gender>
            <city>Karachi</city>
        </personalInfo>
        <contact>
            <email>fatima@gmail.com</email>
        </contact>
        <course>Computer Science</course>
        <skills>
            <skill>Python</skill>
            <skill>SQL</skill>
            <skill>Java</skill>
        </skills>
        <marks>95</marks>
        <enrollmentDate>2026-03-01</enrollmentDate>
        <status>Active</status>
    </student>

    <student id="STU007">
        <personalInfo>
            <name>Ahmed Shah</name>
            <age>26</age>
            <gender>Male</gender>
            <city>Lahore</city>
        </personalInfo>
        <contact>
            <email>ahmed@gmail.com</email>
        </contact>
        <course>Web Development</course>
        <skills>
            <skill>React</skill>
            <skill>CSS</skill>
            <skill>JavaScript</skill>
        </skills>
        <marks>81.5</marks>
        <enrollmentDate>2026-03-05</enrollmentDate>
        <status>Active</status>
    </student>

    <student id="STU008">
        <personalInfo>
            <name>Hira Siddiqui</name>
            <age>19</age>
            <gender>Female</gender>
            <city>Islamabad</city>
        </personalInfo>
        <contact>
            <email>hira@gmail.com</email>
        </contact>
        <course>Graphic Design</course>
        <skills>
            <skill>Canva</skill>
            <skill>Figma</skill>
            <skill>Illustrator</skill>
        </skills>
        <marks>89.5</marks>
        <enrollmentDate>2026-03-12</enrollmentDate>
        <status>Active</status>
    </student>

    <student id="STU009">
        <personalInfo>
            <name>Bilal Ahmed</name>
            <age>28</age>
            <gender>Male</gender>
            <city>Multan</city>
        </personalInfo>
        <contact>
            <email>bilal@gmail.com</email>
        </contact>
        <course>Computer Science</course>
        <skills>
            <skill>Java</skill>
            <skill>Database</skill>
            <skill>Python</skill>
        </skills>
        <marks>68</marks>
        <enrollmentDate>2026-03-20</enrollmentDate>
        <status>Inactive</status>
    </student>

    <student id="STU010">
        <personalInfo>
            <name>Zara Iqbal</name>
            <age>22</age>
            <gender>Female</gender>
            <city>Hyderabad</city>
        </personalInfo>
        <contact>
            <email>zara@gmail.com</email>
        </contact>
        <course>Web Development</course>
        <skills>
            <skill>HTML</skill>
            <skill>CSS</skill>
            <skill>React</skill>
        </skills>
        <marks>94.5</marks>
        <enrollmentDate>2026-04-01</enrollmentDate>
        <status>Active</status>
    </student>

</students>`

let parse = new DOMParser();
let parseObj = parse.parseFromString(studentData, "text/xml");

let students = parseObj.getElementsByTagName("student");

for (let i = 0; i < students.length; i++) {
    let Name = students[i].getElementsByTagName("name")[0].textContent;
    let Age = students[i].getElementsByTagName("age")[0].textContent;
    let Gender = students[i].getElementsByTagName("gender")[0].textContent;
    let City = students[i].getElementsByTagName("city")[0].textContent;
    let Email = students[i].getElementsByTagName("email")[0].textContent;
    let Course = students[i].getElementsByTagName("course")[0].textContent;
    let Skills = students[i].getElementsByTagName("skill")[0].textContent;
    let Marks = students[i].getElementsByTagName("marks")[0].textContent;
    let Enrollment = students[i].getElementsByTagName("enrollmentDate")[0].textContent;
    let Status = students[i].getElementsByTagName("status")[0].textContent;
    document.write(`
    <div class="student-row">
        ${Name}
        ${Age}
        ${Gender}
        ${City}
        ${Email}
        ${Course}
        ${Skills}
        ${Marks}
        ${Enrollment}
        ${Status}
    </div>
`);
}
