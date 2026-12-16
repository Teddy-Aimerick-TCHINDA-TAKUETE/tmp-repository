import TopBar from './components/TopBar'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Footer from './components/Footer'
import Dashboard from './pages/Dashboard'

function App() {

    return (
        <>
            <TopBar />

            <div className="container-fluid flex-grow-1 d-lg-flex flex-column">
                <div className="row flex-grow-1">
                    <Sidebar />

                    <main className="col-lg-10 p-4">
                        <Header />
                        <Dashboard />
                    </main>
                </div>
            </div>

            <Footer />
        </>
    )
}

export default App
