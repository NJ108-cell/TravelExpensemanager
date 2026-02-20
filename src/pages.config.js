import Dashboard from './pages/Dashboard';
import CaptureTrip from './pages/CaptureTrip';
import TripList from './pages/TripList';
import TripDetail from './pages/TripDetail';
import AdminDashboard from './pages/AdminDashboard';
import Analytics from './pages/Analytics';
import Gamification from './pages/Gamification';
import Layout from './Layout.jsx';


export const PAGES = {
    "Dashboard": Dashboard,
    "CaptureTrip": CaptureTrip,
    "TripList": TripList,
    "TripDetail": TripDetail,
    "AdminDashboard": AdminDashboard,
    "Analytics": Analytics,
    "Gamification": Gamification,
}

export const pagesConfig = {
    mainPage: "Dashboard",
    Pages: PAGES,
    Layout: Layout,
};