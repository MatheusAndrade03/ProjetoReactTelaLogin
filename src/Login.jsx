import { useState } from 'react';

function Login() {
  // Estados para armazenar os valores dos inputs e a mensagem de retorno
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  // Função disparada ao clicar no botão "Acessar"
  const handleLogin = () => {
    // Local aonde configura os valores esperados de login esenha 
    const emailCorreto = "Admin@gmail.com";
    const senhaCorreta = "teste123";

   
    if (email === emailCorreto && senha === senhaCorreta) {
      setMensagem("Acessado com sucesso!");
    } else {
      setMensagem("Usuário ou senha incorretos!");
    }

  

  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Login</h1>
      
      <div style={{ marginBottom: '10px' }}>
        <input 
          type="email" 
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)} 
          style={{ display: 'block', marginBottom: '5px', padding: '5px', width: '200px' }}
        />
        
        <input 
          type="password" 
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)} 
          style={{ display: 'block', marginBottom: '10px', padding: '5px', width: '200px' }}
        />
        
        <button onClick={handleLogin} style={{ padding: '5px 15px', cursor: 'pointer' }}>
          Acessar
        </button>
      </div>

      {/* Exibição da label com a mensagem de validação */}
      {mensagem && (
        <p style={{ fontWeight: 'bold', marginTop: '20px' }}>
          {mensagem}
        </p>
      )}
    </div>
  );
}

export default Login;