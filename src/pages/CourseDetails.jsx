import { useState } from "react";

const courseDetails = {
  id: "html-css-foundations",
  title: "Web Foundations: HTML & CSS",
  provider: "InnovBridge",
  instructor: {
    name: "InnovBridge Web Team",
    bio: "A team of frontend engineers and educators focused on building strong web foundations for beginners.",
  },
  category: "Technology",
  level: "Beginner",
  duration: "3 weeks",
  priceType: "free",
  price: 0,

  description:
    "This course is designed for beginners who want to start their journey in web development. You will learn how the web works, how to structure content using HTML, and how to style responsive layouts using modern CSS techniques.",

  whatYouWillLearn: [
    "How the web works (browser, server, HTML, CSS)",
    "Write clean and semantic HTML",
    "Style websites using modern CSS",
    "Build responsive layouts with Flexbox",
    "Create a complete static website",
  ],

  prerequisites: [
    "Basic computer usage",
    "No prior coding experience required",
  ],

  skillsGained: [
    "HTML5",
    "CSS3",
    "Responsive Design",
    "Flexbox",
    "Web Accessibility Basics",
  ],

  modules: [
    {
      id: "module-1",
      title: "Introduction to the Web & HTML Basics",
      description:
        "Understand how the web works and learn the fundamentals of HTML.",
      lessons: [
        {
          id: "lesson-1-1",
          title: "How the Web Works",
          videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
          duration: "8 min",
        },
        {
          id: "lesson-1-2",
          title: "HTML Structure & Tags",
          videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
          duration: "12 min",
        },
        {
          id: "lesson-1-3",
          title: "Semantic HTML",
          videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
          duration: "10 min",
        },
      ],
      assignment:
        "Create a basic HTML page with headings, paragraphs, lists, and links.",
    },

    {
      id: "module-2",
      title: "CSS Fundamentals",
      description:
        "Learn how to style web pages using CSS and understand layout basics.",
      lessons: [
        {
          id: "lesson-2-1",
          title: "CSS Syntax & Selectors",
          videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
          duration: "15 min",
        },
        {
          id: "lesson-2-2",
          title: "Box Model & Positioning",
          videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
          duration: "14 min",
        },
        {
          id: "lesson-2-3",
          title: "Colors, Fonts & Spacing",
          videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
          duration: "11 min",
        },
      ],
      assignment:
        "Style your HTML page using colors, fonts, margins, and padding.",
    },

    {
      id: "module-3",
      title: "Responsive Design & Flexbox",
      description:
        "Make your website responsive and adaptable to different screen sizes.",
      lessons: [
        {
          id: "lesson-3-1",
          title: "Responsive Design Principles",
          videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
          duration: "10 min",
        },
        {
          id: "lesson-3-2",
          title: "Flexbox Layout",
          videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
          duration: "18 min",
        },
        {
          id: "lesson-3-3",
          title: "Building a Responsive Layout",
          videoUrl: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
          duration: "16 min",
        },
      ],
      assignment:
        "Build a responsive multi-section webpage using Flexbox.",
    },
  ],

  finalProject: {
    title: "Personal Portfolio Website",
    description:
      "Build a complete responsive personal portfolio website using HTML and CSS.",
    requirements: [
      "Semantic HTML structure",
      "Responsive layout using Flexbox",
      "Clean typography and spacing",
      "Deployed on GitHub Pages",
    ],
  },

  certification: {
    available: true,
    description:
      "Receive a course completion certificate from InnovBridge after finishing all modules and the final project.",
  },
};

export default function CourseDetail() {
  const course = courseDetails;

  const [currentLesson, setCurrentLesson] = useState(
    course.modules[0].lessons[0]
  );

  const [completedLessons, setCompletedLessons] = useState({});

  /* -----------------------------
     Progress Logic
  ------------------------------ */
  const totalLessons = course.modules.reduce(
    (sum, m) => sum + m.lessons.length,
    0
  );

  const completedCount = Object.keys(completedLessons).length;
  const progressPercent = Math.round(
    (completedCount / totalLessons) * 100
  );

  const markCompleted = (lessonId) => {
    setCompletedLessons((prev) => ({
      ...prev,
      [lessonId]: true,
    }));
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-10">

      {/* =======================
          COURSE HEADER
      ======================== */}
      <div>
        <h1 className="text-3xl font-bold">{course.title}</h1>
        <p className="text-gray-600 mt-1">
          {course.provider} • {course.level} • {course.duration}
        </p>

        <div className="flex flex-wrap gap-4 mt-3 text-sm">
          <span className="px-3 py-1 bg-gray-100 rounded">
            Category: {course.category}
          </span>
          {course.priceType === "free" ? (
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded">
              Free Course
            </span>
          ) : (
            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded">
              ₹{course.price}
            </span>
          )}
        </div>
      </div>

      {/* =======================
          COURSE DESCRIPTION
      ======================== */}
      <section>
        <h2 className="text-xl font-semibold mb-2">
          About this course
        </h2>
        <p className="text-gray-700 leading-relaxed">
          {course.description}
        </p>
      </section>

      {/* =======================
          WHAT YOU WILL LEARN
      ======================== */}
      <section>
        <h2 className="text-xl font-semibold mb-3">
          What you will learn
        </h2>
        <ul className="grid md:grid-cols-2 gap-2 list-disc ml-5 text-gray-700">
          {course.whatYouWillLearn.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      {/* =======================
          SKILLS & PREREQUISITES
      ======================== */}
      <section className="grid md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold mb-3">
            Skills you’ll gain
          </h2>
          <div className="flex flex-wrap gap-2">
            {course.skillsGained.map((skill, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-blue-100 text-blue-800 rounded text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-3">
            Prerequisites
          </h2>
          <ul className="list-disc ml-5 text-gray-700">
            {course.prerequisites.map((req, i) => (
              <li key={i}>{req}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* =======================
          COURSE CONTENT
      ======================== */}
      <section className="grid lg:grid-cols-3 gap-6">
        {/* VIDEO PLAYER */}
        <div className="lg:col-span-2">
          <div className="border rounded-xl overflow-hidden bg-black">
            <video
              key={currentLesson.id}
              src={currentLesson.videoUrl}
              controls
              className="w-full h-[420px]"
              onEnded={() => markCompleted(currentLesson.id)}
            />
          </div>

          <div className="mt-4">
            <h3 className="text-lg font-semibold">
              {currentLesson.title}
            </h3>
            <p className="text-sm text-gray-500">
              Duration: {currentLesson.duration}
            </p>

            {completedLessons[currentLesson.id] && (
              <p className="text-green-600 text-sm mt-1">
                ✔ Lesson completed
              </p>
            )}
          </div>
        </div>

        {/* MODULE SIDEBAR */}
        <div className="border rounded-xl p-5 bg-white">
          <p className="text-sm font-medium mb-2">
            Progress: {progressPercent}%
          </p>
          <div className="w-full h-2 bg-gray-200 rounded mb-4">
            <div
              className="h-2 bg-blue-600 rounded"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {course.modules.map((module) => (
            <div key={module.id} className="mb-4">
              <h4 className="font-semibold text-sm mb-2">
                {module.title}
              </h4>

              {module.lessons.map((lesson) => {
                const isActive =
                  currentLesson.id === lesson.id;
                const isCompleted =
                  completedLessons[lesson.id];

                return (
                  <button
                    key={lesson.id}
                    onClick={() => setCurrentLesson(lesson)}
                    className={`
                      w-full text-left px-3 py-2 mb-1 rounded-md text-sm
                      flex justify-between items-center
                      ${
                        isActive
                          ? "bg-blue-100 text-blue-800"
                          : "hover:bg-gray-100"
                      }
                    `}
                  >
                    <span>{lesson.title}</span>
                    {isCompleted && (
                      <span className="text-green-600 text-xs">
                        ✔
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* =======================
          FINAL PROJECT
      ======================== */}
      <section>
        <h2 className="text-xl font-semibold mb-2">
          Final Project
        </h2>
        <p className="text-gray-700 mb-2">
          <strong>{course.finalProject.title}</strong>
        </p>
        <p className="text-gray-700 mb-3">
          {course.finalProject.description}
        </p>
        <ul className="list-disc ml-5 text-gray-700">
          {course.finalProject.requirements.map((req, i) => (
            <li key={i}>{req}</li>
          ))}
        </ul>
      </section>

      {/* =======================
          CERTIFICATION
      ======================== */}
      <section>
        <h2 className="text-xl font-semibold mb-2">
          Certification
        </h2>
        <p className="text-gray-700">
          {course.certification.description}
        </p>
      </section>

    </div>
  );
}
