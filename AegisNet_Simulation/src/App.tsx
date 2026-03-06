import { PacketProvider } from './context/PacketContext';
import { DashboardLayout } from './components/DashboardLayout';

function App() {
  return (
    <PacketProvider>
      <DashboardLayout onSignOut={() => console.log('Sign out clicked')} />
    </PacketProvider>
  );
}

export default App;
