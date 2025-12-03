import { Route, Router } from "wouter";
import Home from "./pages/Home";
import AppSidebar from "./components/layout/AppSidebar";
import Archived from "./pages/Archived";

export default function App() {
    return (
        <Router>
            <AppSidebar>
                <Route path="/" component={Home} />
                <Route path="/archived" component={Archived} />
            </AppSidebar>
        </Router>
    );
}
