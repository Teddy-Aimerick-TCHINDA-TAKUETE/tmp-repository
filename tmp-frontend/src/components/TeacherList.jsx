import TeacherCard from './TeacherCard'
import { teachers } from '../data/teachers'

function TeacherList() {

    return (
        <section id="enseignants">
            <h2 className="h4 mb-3">Enseignants</h2>

            <div className="row g-3">
                {teachers.map((teacher) => (
                    <div className="col-md-6 col-xl-4" key={teacher.id}>
                        <TeacherCard teacher={teacher} />
                    </div>
                ))}
            </div>
        </section>
    )
}

export default TeacherList
