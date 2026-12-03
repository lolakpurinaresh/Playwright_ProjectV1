import {faker} from '@faker-js/faker';

export class DataGenerator {
    
    static getFirstname(): string {
        return faker.person.firstName();
    }

    static getLastname(): string {
        return faker.person.lastName();
    }

    static getEmail(): string {
    return faker.internet.email();
  }

  static getPassword(): string {
    return faker.internet.password();
  }
}