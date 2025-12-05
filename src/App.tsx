import { Route, Router } from "wouter";
import Archived from "./pages/Archived";
import Home from "./pages/Home";

export default function App() {
    return (
        <Router>
            <Route path="/" component={Home} />
            <Route path="/archived" component={Archived} />
        </Router>
    );
}
