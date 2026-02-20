function createStudent(name, age) {
  return {
    name,
    age,
    sayHi: function () {
      console.log(
        `Hi, my name is ${this.name} and I am ${this.age} years old.`
      );
    }
  };
}

function createStudentinClass(name, age, classes, grade) {
  let student = createStudent(name, age);
  student.classes = classes;
  student.grade = grade;

  student.registrate = function () {
    console.log(`${this.name} is registering into ${this.classes}.`);
  };

  student.getGrade = function () {
    console.log(`${this.name} get ${this.grade}.`);
  };

  return student;
}

function registerStudentToClass(student, className, grade) {
  student.classes = className;
  student.grade = grade;

  console.log(
    `${student.name} registered into ${className} and got grade ${grade}`
  );
}

const stu = createStudentinClass('Mai Ha thi', 18, '21CNTCLC', 8);
stu.sayHi();
stu.registrate();
stu.getGrade();

const stu2 = createStudentinClass('Mai An Thuy', 28, '21CNTCLC', 9);
stu2.registrate();
stu2.getGrade();

registerStudentToClass(stu, '21CNTCLC', 8);
registerStudentToClass(stu2, '21CNTCLC', 9);

stu.registrate();
stu.getGrade();

stu2.registrate();
stu2.getGrade();
