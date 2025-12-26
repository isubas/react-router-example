import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import "./index.css"
import App from './App.jsx'
import News from './components/News.jsx';
import Todos from './components/Todos.jsx';
import TodoDetail from './components/TodoDetail.jsx';
import Product from './components/Product.jsx';
import SplatExample from './components/SplatExample.jsx';
import Layout from './components/Layout.jsx';
import Users from './components/admin/Users.jsx';
import AdminLayout from './components/AdminLayout.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />} >
          <Route path='/' element={<App />} />
          <Route path="/haberler" element={<News />} />
          <Route path="/todos" element={<Todos />} />
          <Route path="/todos/:id" element={<TodoDetail />} />
          <Route path="/categories/:categoryId/products/:productId" element={<Product />} />
          <Route path="/file/*" element={<SplatExample />} />
        </Route>

        <Route path="admin" element={<AdminLayout />} >
          <Route path="users" element={<Users />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode >,
)
