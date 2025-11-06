import admController from './controller/admController.js'
import loginAdmController from './controller/loginAdmController.js'
import loginController from './controller/loginController.js'
import usuarioController from './controller/usuarioController.js'


export function adicionarRotas(api) {
  api.use(admController)
  api.use(loginAdmController)
  api.use(loginController)
  api.use(usuarioController);
}