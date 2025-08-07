interface Student {
  name: string;
  age: number;
  email: string;
}

function introduceStudent(student: Student): void {
  console.log(`Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}.`);
}

const student: Student = {
  name: "nhat",
  age: 21,
  email: "nhat@gmail.com"
};

introduceStudent(student);