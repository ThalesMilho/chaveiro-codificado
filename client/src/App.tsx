import { Route, Switch } from "wouter";
import Home from "./pages/Home";

function App() {
  const fallbackHref = import.meta.env.BASE_URL.replace(/\/+$/, "") || "/";

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route>
        <div className="min-h-screen bg-[#1a1a1a] text-white flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">404 - Página não encontrada</h1>
            <a href={fallbackHref} className="text-[#ffd700] hover:text-[#ffed4e] underline">
              Voltar para a página inicial
            </a>
          </div>
        </div>
      </Route>
    </Switch>
  );
}

export default App;
