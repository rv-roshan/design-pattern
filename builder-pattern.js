class Address {
    constructor(zipCode, city) {
        this.zipCode = zipCode
        this.city = city
    }
}

class User {
    constructor(name, { age, phoneNumber = '56789', address } = {}) {
        this.name = name
        this.age = age
        this.phoneNumber = phoneNumber
        this.address = address
    }
}

let newBuilder = new User('Rithvick', { phoneNumber: '43219', address: new Address('628906', 'Tuticorin') });

console.log("builder:", newBuilder);