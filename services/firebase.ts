// Importa a função para inicializar o app Firebase
import { initializeApp } from 'firebase/app';

// Importa o serviço de autenticação do Firebase
import { getAuth } from 'firebase/auth';

// Importa o serviço de banco de dados Firestore do Firebase
import { getFirestore } from 'firebase/firestore';

// Configuração do Firebase com as credenciais do seu projeto (essas chaves são públicas, mas cuidado para não vazar credenciais secretas)
const firebaseConfig = {
  apiKey: "AIzaSyCXKUpy5bXPPNrstc6ayHQTcXLjbwsNnEw",          // Chave pública da API
  authDomain: "tasks-b52c5.firebaseapp.com",                  // Domínio autorizado para autenticação
  projectId: "tasks-b52c5",                                   // ID do projeto Firebase
  storageBucket: "tasks-b52c5.firebasestorage.app",           // Bucket para armazenar arquivos (storage)
  messagingSenderId: "768498658017",                          // ID do remetente para mensagens (push notifications)
  appId: "1:768498658017:web:b1fb529cdd07669e22e5a0",        // ID do app Firebase para web
};

// Inicializa o app Firebase com as configurações acima
const app = initializeApp(firebaseConfig);

// Exporta o serviço de autenticação inicializado para ser usado em outras partes do app
export const auth = getAuth(app);

// Exporta o serviço do Firestore (banco de dados em nuvem) inicializado para ser usado em outras partes do app
export const db = getFirestore(app);
