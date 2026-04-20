import { RouterProvider  } from 'react-router-dom'
import './css/App.css'
import { MovieProvider } from './contexts/MovieContext'
import { router } from './routes/router'; 


function App() {
  
  return (
      <>  
        <MovieProvider>
          {/* El RouterProvider DEBE ser el elemento principal aquí */}
          <RouterProvider router={router} />
        </MovieProvider>
      </>
  )
}

export default App;
