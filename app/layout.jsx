import './globals.css';
import { AuthProvider } from '../components/AuthProvider';
import { Header, Footer } from '../components/Shell';
export const metadata = { title: 'Saad | Home kitchens in Lahore', description: 'Discover food from local home kitchens in Lahore, Pakistan.' };
export default function RootLayout({ children }) {
  return <html lang="en"><body><AuthProvider><Header/><main className="main">{children}</main><Footer/></AuthProvider></body></html>;
}
