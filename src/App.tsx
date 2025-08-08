import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import { Layout } from './Layout';
import { HomePage } from './Page/HomePage/HomePage';

function App() {
  const router = createBrowserRouter(createRoutesFromElements(
    <Route path='/yatibrand'  element={<Layout/>}>
      <Route index element={<HomePage/>}/>
    </Route>
  ))
  return (
    <div className="App">
      <RouterProvider router={router}/>
    </div>
  );
}

export default App;
