import '../styles/TeacherCard.css'

function TeacherCard({ teacher }) {

    return (
        <article className="teacher-card card h-100 shadow-sm">
            <div className="card-body d-flex align-items-center gap-3">
                <span className="teacher-avatar" aria-hidden="true">
                    {teacher.prenom[0]}{teacher.nom[0]}
                </span>
                <div>
                    <h3 className="h6 mb-1">{teacher.prenom} {teacher.nom}</h3>
                    <a className="d-block small" href={`mailto:${teacher.email}`}>{teacher.email}</a>
                    <span className="small text-secondary">Bureau {teacher.bureau}</span>
                </div>
            </div>
        </article>
    )
}

export default TeacherCard
