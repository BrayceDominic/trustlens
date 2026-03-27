import { RouterProvider } from 'react-router';
import { router } from './routes';

export default function App() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#042E1F] via-[#0D5D3C] to-[#EDF8F1] p-6">
      {/* Mobile Container - iPhone 14 dimensions */}
      <div className="w-[390px] h-[844px] bg-gradient-to-b from-white/95 to-[#E6F7EE] shadow-[0_20px_45px_rgba(0,0,0,0.25)] rounded-[40px] overflow-hidden relative border border-green-200">
        {/* Device Frame */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-[#0A3F2E] rounded-b-3xl z-50" />
        </div>
        
        {/* App Content */}
        <div className="h-full overflow-y-auto">
          <RouterProvider router={router} />
        </div>
      </div>
    </div>
  );
}
