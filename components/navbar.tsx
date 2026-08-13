import { Box } from "lucide-react";
import Button from "./Button";
import { useOutletContext } from "react-router";

const Navbar = () => {
    const { isSignedIn, userName, signIn, signOut } = useOutletContext<AuthContext>();
    const handleAuthClick = async () => {
        if (isSignedIn) {
            try{
                await signOut();
            } 
            catch(e) {
                console.error("Error signing out:", e);
            }
            return;
        }
        try {
            await signIn();
        } 
        catch (e) {
            console.error("Error signing in:", e);
        }
    };

  return (
    <header className="navbar">
        <nav className="inner">
            <div className="left">
                <div className="brand">
                    <Box className="logo" />
                        <span className="name">Roomify</span>
                </div>
                <ul className="links">
                    <li><a href="#">Products</a></li>
                    <li><a href="#">Pricing</a></li>
                    <li><a href="#">Community</a></li>
                    <li><a href="#">Enterprise</a></li>
                </ul>
            </div>
            <div className="actions">
                { isSignedIn ? (
                    <>
                    <span className="greeting">
                        {userName ? `Hello, ${userName}` : "Signed In"}
                    </span>
                    <Button size="sm" className="btn" onClick={handleAuthClick}>
                        Sign Out
                    </Button>
                    </>
                ) : (
                    <>
                    <Button size="sm" variant="ghost" onClick={handleAuthClick}>
                        Login
                    </Button>
                    <a href="#" className="cta">Get Started</a>
                    </>
                        
                )
                }
                
            </div>
        </nav>
    </header>
  );
};

export default Navbar;