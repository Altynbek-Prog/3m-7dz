class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  print(checkPassword) {
    if (checkPassword === 123) {
      console.log(`Name: ${this.name}; Age: ${this.age}`);
    }
  }
}

const Student = class extends User {
  #password;

  constructor(name, age, username, password) {
    super(name, age);
    this.username = this.username;
    this.#password = password;
  }

  print(checkPassword) {
    if (checkPassword === this.#password) {
      console.log(`Name: ${this.name}; Age: ${this.age} `);
    }
  }
};

const user1 = new User("Altynbek", 16);
user1.print(123);

const student1 = new Student("Iskender", 17, "", 234);
student1.print(234);
