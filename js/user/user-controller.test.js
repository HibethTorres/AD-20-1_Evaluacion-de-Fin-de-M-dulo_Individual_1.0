const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

//Implementar 1 prueba para la función add() que verifica un usuario que no está en la lista de usuarios.

test('verify user not in userController', () => {    
    let user = new User(5678,"Luz", "luz@generation.org");
    expect(userController.getUsers()).not.toContain(user);
  });

//Implementar 1 prueba para la función remove() que verifica que un usuario que no está en la lista de usuarios no se puede eliminar.

test('remove user not in userController', () => {    
    let user = new User(9101,"Tiky", "tiky@generation.org");
    userController.remove(user);
    expect(userController.getUsers()).not.toContain(user);
  });

//Implementar 2 pruebas unitarias para la función findByEmail()

test('find user by email in userController', () => {
    let user = new User(1234,"Santiago", "santiago@generation.org");
    let foundUser = userController.findByEmail("santiago@generation.org");
    expect(foundUser).toStrictEqual(user);
  });

test('find user by email not in userController', () => {
    let foundUser = userController.findByEmail("serch@generation.org");
    expect(foundUser).toBeUndefined();
  });

//Implementar 2 pruebas unitarias para la función findById()

test('find user by id in userController', () => {
    let user = new User(1234,"Santiago", "santiago@generation.org");
    let foundUser = userController.findById(1234);
    expect(foundUser).toStrictEqual(user);
  });

test('find user by id not in userController', () => {
    let foundUser = userController.findById(5555);
    expect(foundUser).toBeUndefined();
  });
