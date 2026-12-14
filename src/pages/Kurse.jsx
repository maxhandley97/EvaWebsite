
import React from 'react'
import './Kurse.css'
import courses from '../data/courses.json'
import { Link } from 'react-router-dom'

const Kurse = () => {

    const sortedCourses = [...courses].sort((a, b) => {
        const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0
        const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0

        return dateB - dateA
    })
    return (
        <div className="kurse-page">
            <h1>Kurse und Preise</h1>

            <p className="kurse-intro">
                Hier finden Sie aktuelle Kurse, Termine und Informationen.
            </p>

            <div className="kurse-list">
                {courses.length === 0 ? (
                    <p>Zurzeit sind keine Kurse verfügbar.</p>
                ) : (
                    sortedCourses.map((course) => (
                        <article className="kurs-entry" key={course.id}>
                            <div className="kurs-content">
                                <h2>{course.title}</h2>

                                {course.subtitle && (
                                    <h3>{course.subtitle}</h3>
                                )}

                                {course.description && (
                                    <p className="kurs-description">
                                        {course.description}
                                    </p>
                                )}

                                {course.dates && (
                                    <p>
                                        <strong>Termine:</strong> {course.dates}
                                    </p>
                                )}

                                {course.price && (
                                    <p>
                                        <strong>Preise:</strong> {course.price}
                                    </p>
                                )}

                                <Link to="/contact" className="kurs-anmeldung">
                                    Anmeldung
                                </Link>
                            </div>

                            {course.image && (
                                <img
                                    className="kurs-image"
                                    src={course.image}
                                    alt={course.title}
                                />
                            )}
                        </article>
                    ))
                )}
            </div>
        </div>
    )
}

export default Kurse
