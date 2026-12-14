
import React from 'react'
import './Kurse.css'
import courses from '../data/courses.json'

const Kurse = () => {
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
                    courses.map((course) => (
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

                                {course.registration && (
                                    <p>
                                        <strong>Anmeldung:</strong> {course.registration}
                                    </p>
                                )}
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
