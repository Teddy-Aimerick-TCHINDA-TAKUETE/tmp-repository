import TeacherList from '../components/TeacherList'
import { teachers } from '../data/teachers'

const cards = [
    { title: 'Enseignants', value: teachers.length },
    { title: 'Matières', value: 'À venir' },
    { title: 'Messages', value: 'À venir' },
]

function Dashboard() {

    return (
        <>
            <section id="tableau-de-bord" className="mb-5">
                <h2 className="h4 mb-3">Tableau de bord</h2>

                <div className="row g-3">
                    {cards.map((card) => (
                        <div className="col-md-4" key={card.title}>
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">
                                    <h3 className="h6 text-secondary">{card.title}</h3>
                                    <p className="fs-3 fw-semibold mb-0">{card.value}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <TeacherList />
        </>
    )
}

export default Dashboard
