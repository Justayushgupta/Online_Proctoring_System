import AuthBootstrap from "./components/common/AuthBootstrap.jsx";

import AppRoutes from "./routes/AppRoutes.jsx";

const App = () => {
  return (
    <AuthBootstrap>
      <AppRoutes />
    </AuthBootstrap>
  );
};

export default App;