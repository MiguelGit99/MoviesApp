import { Outlet } from 'react-router-dom';
import NavBar from '../components/NavBar';

const Layout = () => {
  return (
    <>
      <NavBar />
      <main className='main-content'>
        {/* Aquí es donde se renderizarán Home o Favorites */}
        <Outlet /> 
      </main>
    </>
  );
};

export default Layout;
