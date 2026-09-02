import React, {
  useEffect,
  useState
} from "react";

import {
  Navigate
} from "react-router-dom";

import {
  BookOpen,
  Users,
  Plus,
  Edit3,
  Trash2,
  ClipboardList,
  LogOut,
  Save,
  X,
  CheckCircle,
  Clock,
  FileText
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import {
  getMyFacilitator,
  getMyLessons,
  createLesson,
  updateLesson,
  deleteLesson,
  getLessonMaterials,
  addMaterial,
  deleteMaterial,
  getQuiz,
  createQuiz,
  createQuestion,
  createOption,
  deleteQuestion,
  getParticipantProgress
} from "../../services/facilitatorService";

function h(type, props, ...children) {
  return React.createElement(
    type,
    props,
    ...children
  );
}

function StaffLogin() {
  const {
    signInStaff
  } = useAuth();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const [busy, setBusy] =
    useState(false);

  async function submit(event) {
    event.preventDefault();

    setBusy(true);
    setError("");

    const result =
      await signInStaff(
        email,
        password
      );

    if (!result.success) {
      setError(result.error);
    }

    setBusy(false);
  }

  return h(
    "div",
    { className: "auth-page" },

    h(
      "div",
      { className: "auth-card" },

      h(
        "div",
        { className: "auth-header" },

        h(
          "span",
          { className: "auth-eyebrow" },
          "FACILITATOR PORTAL"
        ),

        h(
          "h1",
          null,
          "Facilitator Sign In"
        ),

        h(
          "p",
          null,
          "Access your learning and participant management workspace."
        )
      ),

      error &&
        h(
          "div",
          { className: "alert alert-error" },
          error
        ),

      h(
        "form",
        {
          className: "auth-form",
          onSubmit: submit
        },

        h(
          "label",
          null,
          "Email",
          h("input", {
            type: "email",
            value: email,
            onChange: (e) =>
              setEmail(e.target.value),
            required: true
          })
        ),

        h(
          "label",
          null,
          "Password",
          h("input", {
            type: "password",
            value: password,
            onChange: (e) =>
              setPassword(e.target.value),
            required: true
          })
        ),

        h(
          "button",
          {
            className: "btn btn-primary",
            type: "submit",
            disabled: busy
          },
          busy
            ? "Signing in..."
            : "Sign In"
        )
      )
    )
  );
}

function FacilitatorDashboard() {
  const {
    user,
    profile,
    isAuthenticated,
    isFacilitator,
    isSuperAdmin,
    logout
  } = useAuth();

  const [facilitator, setFacilitator] =
    useState(null);

  const [lessons, setLessons] =
    useState([]);

  const [participants, setParticipants] =
    useState([]);

  const [activeTab, setActiveTab] =
    useState("overview");

  const [selectedLesson, setSelectedLesson] =
    useState(null);

  const [materials, setMaterials] =
    useState([]);

  const [quiz, setQuiz] =
    useState(null);

  const [showLessonForm, setShowLessonForm] =
    useState(false);

  const [showMaterialForm, setShowMaterialForm] =
    useState(false);

  const [showQuizForm, setShowQuizForm] =
    useState(false);

  const [busy, setBusy] =
    useState(false);

  const [error, setError] =
    useState("");

  const [lessonForm, setLessonForm] =
    useState({
      title: "",
      description: "",
      category: "",
      estimated_minutes: 10,
      status: "draft",
      is_featured: false
    });

  const [materialForm, setMaterialForm] =
    useState({
      title: "",
      description: "",
      material_type: "article",
      language: "en",
      file_url: "",
      external_url: "",
      article_content: "",
      display_order: 0,
      is_published: false
    });

  const [quizForm, setQuizForm] =
    useState({
      title: "",
      description: "",
      passing_score: 60,
      is_published: false
    });

  const [questionForm, setQuestionForm] =
    useState({
      question_text: "",
      explanation: "",
      points: 1,
      options: [
        "",
        "",
        "",
        ""
      ],
      correct: 0
    });

  async function loadData() {
    if (!user) return;

    try {
      setBusy(true);

      const [
        facilitatorData,
        lessonData
      ] = await Promise.all([
        getMyFacilitator(user.id),
        getMyLessons(user.id)
      ]);

      setFacilitator(
        facilitatorData
      );

      setLessons(
        lessonData
      );

      const lessonIds =
        lessonData.map(
          (lesson) => lesson.id
        );

      const progress =
        await getParticipantProgress(
          lessonIds
        );

      setParticipants(
        progress
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (isFacilitator) {
      loadData();
    }
  }, [
    isFacilitator,
    user?.id
  ]);

  if (!isAuthenticated) {
    return h(StaffLogin);
  }

  if (isSuperAdmin) {
    return h(
      Navigate,
      {
        to: "/admin",
        replace: true
      }
    );
  }

  if (!isFacilitator) {
    return h(
      Navigate,
      {
        to: "/parent",
        replace: true
      }
    );
  }

  function openNewLesson() {
    setLessonForm({
      title: "",
      description: "",
      category: "",
      estimated_minutes: 10,
      status: "draft",
      is_featured: false
    });

    setSelectedLesson(null);
    setShowLessonForm(true);
  }

  function openEditLesson(lesson) {
    setLessonForm({
      title: lesson.title || "",
      description:
        lesson.description || "",
      category:
        lesson.category || "",
      estimated_minutes:
        lesson.estimated_minutes || 10,
      status:
        lesson.status || "draft",
      is_featured:
        Boolean(lesson.is_featured)
    });

    setSelectedLesson(lesson);
    setShowLessonForm(true);
  }

  async function saveLesson(event) {
    event.preventDefault();

    try {
      setBusy(true);
      setError("");

      if (selectedLesson) {
        await updateLesson(
          selectedLesson.id,
          lessonForm
        );
      } else {
        await createLesson(
          user.id,
          lessonForm
        );
      }

      setShowLessonForm(false);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function removeLesson(lesson) {
    if (
      !window.confirm(
        `Delete "${lesson.title}"?`
      )
    ) {
      return;
    }

    try {
      setBusy(true);

      await deleteLesson(
        lesson.id
      );

      if (
        selectedLesson?.id ===
        lesson.id
      ) {
        setSelectedLesson(null);
      }

      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function selectLesson(lesson) {
    try {
      setSelectedLesson(lesson);

      const [
        materialData,
        quizData
      ] = await Promise.all([
        getLessonMaterials(
          lesson.id
        ),
        getQuiz(lesson.id)
      ]);

      setMaterials(
        materialData
      );

      setQuiz(
        quizData
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function saveMaterial(event) {
    event.preventDefault();

    if (!selectedLesson) return;

    try {
      setBusy(true);

      await addMaterial(
        selectedLesson.id,
        materialForm
      );

      setShowMaterialForm(false);

      setMaterialForm({
        title: "",
        description: "",
        material_type: "article",
        language: "en",
        file_url: "",
        external_url: "",
        article_content: "",
        display_order: 0,
        is_published: false
      });

      const data =
        await getLessonMaterials(
          selectedLesson.id
        );

      setMaterials(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function removeMaterial(
    material
  ) {
    if (
      !window.confirm(
        `Delete "${material.title}"?`
      )
    ) {
      return;
    }

    try {
      await deleteMaterial(
        material.id
      );

      setMaterials(
        materials.filter(
          (item) =>
            item.id !== material.id
        )
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function saveQuiz(event) {
    event.preventDefault();

    if (!selectedLesson) return;

    try {
      setBusy(true);

      const created =
        await createQuiz(
          selectedLesson.id,
          quizForm
        );

      setQuiz({
        ...created,
        questions: []
      });

      setShowQuizForm(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function addQuizQuestion(event) {
    event.preventDefault();

    if (!quiz) return;

    try {
      setBusy(true);

      const question =
        await createQuestion(
          quiz.id,
          questionForm
        );

      for (
        let index = 0;
        index <
        questionForm.options.length;
        index += 1
      ) {
        const text =
          questionForm.options[index]
            .trim();

        if (!text) continue;

        await createOption(
          question.id,
          {
            option_text: text,
            is_correct:
              index ===
              Number(
                questionForm.correct
              ),
            display_order:
              index
          }
        );
      }

      const refreshed =
        await getQuiz(
          selectedLesson.id
        );

      setQuiz(refreshed);

      setQuestionForm({
        question_text: "",
        explanation: "",
        points: 1,
        options: [
          "",
          "",
          "",
          ""
        ],
        correct: 0
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function removeQuestion(
    question
  ) {
    if (
      !window.confirm(
        "Delete this question?"
      )
    ) {
      return;
    }

    try {
      await deleteQuestion(
        question.id
      );

      const refreshed =
        await getQuiz(
          selectedLesson.id
        );

      setQuiz(refreshed);
    } catch (err) {
      setError(err.message);
    }
  }

  const publishedCount =
    lessons.filter(
      (lesson) =>
        lesson.status === "published"
    ).length;

  const draftCount =
    lessons.filter(
      (lesson) =>
        lesson.status === "draft"
    ).length;

  return h(
    "div",
    { className: "dashboard-page" },

    h(
      "div",
      {
        className:
          "container dashboard-shell"
      },

      h(
        "aside",
        {
          className:
            "dashboard-sidebar"
        },

        h(
          "div",
          { className: "dashboard-user" },

          h(
            "strong",
            null,
            profile?.full_name ||
              "Facilitator"
          ),

          h(
            "span",
            null,
            facilitator?.communities?.name ||
              "Facilitator"
          )
        ),

        h(
          "nav",
          {
            className:
              "dashboard-nav"
          },

          h(
            "button",
            {
              className:
                activeTab ===
                "overview"
                  ? "active"
                  : "",
              onClick: () =>
                setActiveTab(
                  "overview"
                )
            },
            h(
              BookOpen,
              { size: 18 }
            ),
            "Overview"
          ),

          h(
            "button",
            {
              className:
                activeTab ===
                "lessons"
                  ? "active"
                  : "",
              onClick: () =>
                setActiveTab(
                  "lessons"
                )
            },
            h(
              FileText,
              { size: 18 }
            ),
            "My Lessons"
          ),

          h(
            "button",
            {
              className:
                activeTab ===
                "participants"
                  ? "active"
                  : "",
              onClick: () =>
                setActiveTab(
                  "participants"
                )
            },
            h(
              Users,
              { size: 18 }
            ),
            "Participants"
          )
        ),

        h(
          "button",
          {
            className:
              "dashboard-logout",
            onClick: logout
          },
          h(
            LogOut,
            { size: 18 }
          ),
          "Sign Out"
        )
      ),

      h(
        "main",
        {
          className:
            "dashboard-main"
        },

        h(
          "div",
          {
            className:
              "dashboard-header"
          },

          h(
            "div",
            null,

            h(
              "span",
              {
                className:
                  "dashboard-eyebrow"
              },
              "FACILITATOR WORKSPACE"
            ),

            h(
              "h1",
              null,
              "Welcome, ",
              profile?.full_name ||
                "Facilitator"
            )
          )
        ),

        error &&
          h(
            "div",
            {
              className:
                "alert alert-error"
            },
            error
          ),

        activeTab ===
          "overview" &&
          h(
            React.Fragment,
            null,

            h(
              "div",
              {
                className:
                  "dashboard-stat-grid"
              },

              h(
                "div",
                {
                  className:
                    "dashboard-stat-card"
                },
                h(
                  BookOpen,
                  { size: 22 }
                ),
                h(
                  "strong",
                  null,
                  lessons.length
                ),
                h(
                  "span",
                  null,
                  "Total lessons"
                )
              ),

              h(
                "div",
                {
                  className:
                    "dashboard-stat-card"
                },
                h(
                  CheckCircle,
                  { size: 22 }
                ),
                h(
                  "strong",
                  null,
                  publishedCount
                ),
                h(
                  "span",
                  null,
                  "Published"
                )
              ),

              h(
                "div",
                {
                  className:
                    "dashboard-stat-card"
                },
                h(
                  Clock,
                  { size: 22 }
                ),
                h(
                  "strong",
                  null,
                  draftCount
                ),
                h(
                  "span",
                  null,
                  "Drafts"
                )
              ),

              h(
                "div",
                {
                  className:
                    "dashboard-stat-card"
                },
                h(
                  Users,
                  { size: 22 }
                ),
                h(
                  "strong",
                  null,
                  participants.length
                ),
                h(
                  "span",
                  null,
                  "Learning activities"
                )
              )
            )
          ),

        activeTab ===
          "lessons" &&
          h(
            React.Fragment,
            null,

            h(
              "div",
              {
                className:
                  "dashboard-section-header"
              },

              h(
                "div",
                null,
                h(
                  "h2",
                  null,
                  "My Lessons"
                ),
                h(
                  "p",
                  null,
                  "Create learning content, materials and quizzes."
                )
              ),

              h(
                "button",
                {
                  className:
                    "btn btn-primary",
                  onClick:
                    openNewLesson
                },
                h(
                  Plus,
                  { size: 17 }
                ),
                "New Lesson"
              )
            ),

            h(
              "div",
              {
                className:
                  "dashboard-content-grid"
              },

              h(
                "div",
                {
                  className:
                    "dashboard-list"
                },

                lessons.map(
                  (lesson) =>
                    h(
                      "div",
                      {
                        className:
                          "dashboard-list-item",
                        key:
                          lesson.id
                      },

                      h(
                        "div",
                        null,

                        h(
                          "strong",
                          null,
                          lesson.title
                        ),

                        h(
                          "span",
                          null,
                          lesson.category ||
                            "General"
                        ),

                        h(
                          "small",
                          null,
                          lesson.status
                        )
                      ),

                      h(
                        "div",
                        {
                          className:
                            "dashboard-list-actions"
                        },

                        h(
                          "button",
                          {
                            onClick:
                              () =>
                                selectLesson(
                                  lesson
                                ),
                            title:
                              "Manage content"
                          },
                          h(
                            ClipboardList,
                            {
                              size: 17
                            }
                          )
                        ),

                        h(
                          "button",
                          {
                            onClick:
                              () =>
                                openEditLesson(
                                  lesson
                                )
                          },
                          h(
                            Edit3,
                            {
                              size: 17
                            }
                          )
                        ),

                        h(
                          "button",
                          {
                            onClick:
                              () =>
                                removeLesson(
                                  lesson
                                )
                          },
                          h(
                            Trash2,
                            {
                              size: 17
                            }
                          )
                        )
                      )
                    )
                )
              ),

              selectedLesson &&
                h(
                  "div",
                  {
                    className:
                      "dashboard-editor"
                  },

                  h(
                    "div",
                    {
                      className:
                        "editor-header"
                    },

                    h(
                      "div",
                      null,

                      h(
                        "h2",
                        null,
                        selectedLesson.title
                      ),

                      h(
                        "span",
                        null,
                        "Content Manager"
                      )
                    ),

                    h(
                      "button",
                      {
                        onClick: () =>
                          setSelectedLesson(
                            null
                          )
                      },
                      h(
                        X,
                        { size: 18 }
                      )
                    )
                  ),

                  h(
                    "div",
                    {
                      className:
                        "editor-section"
                    },

                    h(
                      "div",
                      {
                        className:
                          "editor-section-header"
                      },

                      h(
                        "h3",
                        null,
                        "Materials"
                      ),

                      h(
                        "button",
                        {
                          className:
                            "btn btn-small btn-primary",
                          onClick: () =>
                            setShowMaterialForm(
                              true
                            )
                        },
                        h(
                          Plus,
                          { size: 15 }
                        ),
                        "Add Material"
                      )
                    ),

                    materials.map(
                      (material) =>
                        h(
                          "div",
                          {
                            className:
                              "editor-item",
                            key:
                              material.id
                          },

                          h(
                            "div",
                            null,

                            h(
                              "strong",
                              null,
                              material.title
                            ),

                            h(
                              "span",
                              null,
                              `${material.material_type} · ${material.language}`
                            )
                          ),

                          h(
                            "button",
                            {
                              onClick:
                                () =>
                                  removeMaterial(
                                    material
                                  )
                            },
                            h(
                              Trash2,
                              {
                                size: 16
                              }
                            )
                          )
                        )
                    )
                  ),

                  h(
                    "div",
                    {
                      className:
                        "editor-section"
                    },

                    h(
                      "div",
                      {
                        className:
                          "editor-section-header"
                      },

                      h(
                        "h3",
                        null,
                        "Quiz"
                      ),

                      !quiz &&
                        h(
                          "button",
                          {
                            className:
                              "btn btn-small btn-primary",
                            onClick: () =>
                              setShowQuizForm(
                                true
                              )
                          },
                          h(
                            Plus,
                            { size: 15 }
                          ),
                          "Create Quiz"
                        )
                    ),

                    quiz &&
                      h(
                        React.Fragment,
                        null,

                        h(
                          "div",
                          {
                            className:
                              "quiz-summary"
                          },

                          h(
                            "strong",
                            null,
                            quiz.title
                          ),

                          h(
                            "span",
                            null,
                            `${quiz.questions?.length || 0} questions`
                          )
                        ),

                        h(
                          "form",
                          {
                            className:
                              "inline-form",
                            onSubmit:
                              addQuizQuestion
                          },

                          h(
                            "input",
                            {
                              placeholder:
                                "Question",
                              value:
                                questionForm.question_text,
                              onChange:
                                (e) =>
                                  setQuestionForm(
                                    {
                                      ...questionForm,
                                      question_text:
                                        e.target.value
                                    }
                                  ),
                              required:
                                true
                            }
                          ),

                          questionForm.options.map(
                            (
                              option,
                              index
                            ) =>
                              h(
                                "div",
                                {
                                  className:
                                    "quiz-option-input",
                                  key:
                                    index
                                },

                                h(
                                  "input",
                                  {
                                    placeholder:
                                      `Option ${index + 1}`,
                                    value:
                                      option,
                                    onChange:
                                      (e) => {
                                        const next =
                                          [
                                            ...questionForm.options
                                          ];

                                        next[
                                          index
                                        ] =
                                          e.target.value;

                                        setQuestionForm(
                                          {
                                            ...questionForm,
                                            options:
                                              next
                                          }
                                        );
                                      }
                                  }
                                ),

                                h(
                                  "label",
                                  null,

                                  h(
                                    "input",
                                    {
                                      type:
                                        "radio",
                                      name:
                                        "correct",
                                      checked:
                                        Number(
                                          questionForm.correct
                                        ) ===
                                        index,
                                      onChange:
                                        () =>
                                          setQuestionForm(
                                            {
                                              ...questionForm,
                                              correct:
                                                index
                                            }
                                          )
                                    }
                                  ),

                                  "Correct"
                                )
                              )
                          ),

                          h(
                            "button",
                            {
                              className:
                                "btn btn-small btn-primary",
                              type:
                                "submit",
                              disabled:
                                busy
                            },
                            h(
                              Plus,
                              { size: 15 }
                            ),
                            "Add Question"
                          )
                        ),

                        (quiz.questions ||
                          []).map(
                          (
                            question,
                            index
                          ) =>
                            h(
                              "div",
                              {
                                className:
                                  "editor-item",
                                key:
                                  question.id
                              },

                              h(
                                "div",
                                null,

                                h(
                                  "strong",
                                  null,
                                  `${index + 1}. ${question.question_text}`
                                ),

                                h(
                                  "span",
                                  null,
                                  `${question.options?.length || 0} options`
                                )
                              ),

                              h(
                                "button",
                                {
                                  onClick:
                                    () =>
                                      removeQuestion(
                                        question
                                      )
                                },
                                h(
                                  Trash2,
                                  {
                                    size: 16
                                  }
                                )
                              )
                            )
                        )
                      )
                  )
                )
            )
          ),

        activeTab ===
          "participants" &&
          h(
            "div",
            {
              className:
                "dashboard-table-wrap"
            },

            h(
              "div",
              {
                className:
                  "dashboard-section-header"
              },

              h(
                "div",
                null,
                h(
                  "h2",
                  null,
                  "Participant Progress"
                ),
                h(
                  "p",
                  null,
                  "Monitor learning activity across your lessons."
                )
              )
            ),

            h(
              "table",
              {
                className:
                  "dashboard-table"
              },

              h(
                "thead",
                null,

                h(
                  "tr",
                  null,

                  h(
                    "th",
                    null,
                    "Participant"
                  ),

                  h(
                    "th",
                    null,
                    "Lesson"
                  ),

                  h(
                    "th",
                    null,
                    "Progress"
                  ),

                  h(
                    "th",
                    null,
                    "Last Activity"
                  )
                )
              ),

              h(
                "tbody",
                null,

                participants.map(
                  (item) =>
                    h(
                      "tr",
                      {
                        key:
                          item.id
                      },

                      h(
                        "td",
                        null,
                        item.profiles
                          ?.full_name ||
                          "Participant"
                      ),

                      h(
                        "td",
                        null,
                        item.lessons
                          ?.title ||
                          "—"
                      ),

                      h(
                        "td",
                        null,
                        `${item.progress_percent || 0}%`
                      ),

                      h(
                        "td",
                        null,
                        item.updated_at
                          ? new Date(
                              item.updated_at
                            ).toLocaleDateString()
                          : "—"
                      )
                    )
                )
              )
            )
          )
      )
    ),

    showLessonForm &&
      h(
        "div",
        {
          className:
            "modal-backdrop"
        },

        h(
          "div",
          {
            className:
              "modal-card"
          },

          h(
            "div",
            {
              className:
                "modal-header"
            },

            h(
              "h2",
              null,
              selectedLesson
                ? "Edit Lesson"
                : "Create Lesson"
            ),

            h(
              "button",
              {
                onClick: () =>
                  setShowLessonForm(
                    false
                  )
              },
              h(
                X,
                { size: 18 }
              )
            )
          ),

          h(
            "form",
            {
              className:
                "admin-form",
              onSubmit:
                saveLesson
            },

            h(
              "label",
              null,
              "Title",
              h(
                "input",
                {
                  value:
                    lessonForm.title,
                  onChange:
                    (e) =>
                      setLessonForm(
                        {
                          ...lessonForm,
                          title:
                            e.target.value
                        }
                      ),
                  required:
                    true
                }
              )
            ),

            h(
              "label",
              null,
              "Description",
              h(
                "textarea",
                {
                  value:
                    lessonForm.description,
                  onChange:
                    (e) =>
                      setLessonForm(
                        {
                          ...lessonForm,
                          description:
                            e.target.value
                        }
                      ),
                  rows: 4
                }
              )
            ),

            h(
              "label",
              null,
              "Category",
              h(
                "input",
                {
                  value:
                    lessonForm.category,
                  onChange:
                    (e) =>
                      setLessonForm(
                        {
                          ...lessonForm,
                          category:
                            e.target.value
                        }
                      )
                }
              )
            ),

            h(
              "label",
              null,
              "Estimated Minutes",
              h(
                "input",
                {
                  type:
                    "number",
                  min: 1,
                  value:
                    lessonForm.estimated_minutes,
                  onChange:
                    (e) =>
                      setLessonForm(
                        {
                          ...lessonForm,
                          estimated_minutes:
                            e.target.value
                        }
                      )
                }
              )
            ),

            h(
              "label",
              null,
              "Status",
              h(
                "select",
                {
                  value:
                    lessonForm.status,
                  onChange:
                    (e) =>
                      setLessonForm(
                        {
                          ...lessonForm,
                          status:
                            e.target.value
                        }
                      )
                },

                h(
                  "option",
                  {
                    value:
                      "draft"
                  },
                  "Draft"
                ),

                h(
                  "option",
                  {
                    value:
                      "pending_review"
                  },
                  "Pending Review"
                )
              )
            ),

            h(
              "div",
              {
                className:
                  "modal-actions"
              },

              h(
                "button",
                {
                  type:
                    "button",
                  className:
                    "btn btn-secondary",
                  onClick:
                    () =>
                      setShowLessonForm(
                        false
                      )
                },
                h(
                  X,
                  { size: 16 }
                ),
                "Cancel"
              ),

              h(
                "button",
                {
                  type:
                    "submit",
                  className:
                    "btn btn-primary",
                  disabled:
                    busy
                },
                h(
                  Save,
                  { size: 16 }
                ),
                "Save Lesson"
              )
            )
          )
        )
      ),

    showMaterialForm &&
      h(
        "div",
        {
          className:
            "modal-backdrop"
        },

        h(
          "div",
          {
            className:
              "modal-card"
          },

          h(
            "div",
            {
              className:
                "modal-header"
            },

            h(
              "h2",
              null,
              "Add Learning Material"
            ),

            h(
              "button",
              {
                onClick: () =>
                  setShowMaterialForm(
                    false
                  )
              },
              h(
                X,
                { size: 18 }
              )
            )
          ),

          h(
            "form",
            {
              className:
                "admin-form",
              onSubmit:
                saveMaterial
            },

            h(
              "label",
              null,
              "Title",
              h(
                "input",
                {
                  value:
                    materialForm.title,
                  onChange:
                    (e) =>
                      setMaterialForm(
                        {
                          ...materialForm,
                          title:
                            e.target.value
                        }
                      ),
                  required:
                    true
                }
              )
            ),

            h(
              "label",
              null,
              "Material Type",
              h(
                "select",
                {
                  value:
                    materialForm.material_type,
                  onChange:
                    (e) =>
                      setMaterialForm(
                        {
                          ...materialForm,
                          material_type:
                            e.target.value
                        }
                      )
                },

                h(
                  "option",
                  {
                    value:
                      "article"
                  },
                  "Article"
                ),

                h(
                  "option",
                  {
                    value:
                      "video"
                  },
                  "Video"
                ),

                h(
                  "option",
                  {
                    value:
                      "audio"
                  },
                  "Audio"
                )
              )
            ),

            h(
              "label",
              null,
              "Language",
              h(
                "select",
                {
                  value:
                    materialForm.language,
                  onChange:
                    (e) =>
                      setMaterialForm(
                        {
                          ...materialForm,
                          language:
                            e.target.value
                        }
                      )
                },

                h(
                  "option",
                  {
                    value:
                      "en"
                  },
                  "English"
                ),

                h(
                  "option",
                  {
                    value:
                      "fr"
                  },
                  "Français"
                )
              )
            ),

            h(
              "label",
              null,
              "External URL",
              h(
                "input",
                {
                  type:
                    "url",
                  value:
                    materialForm.external_url,
                  onChange:
                    (e) =>
                      setMaterialForm(
                        {
                          ...materialForm,
                          external_url:
                            e.target.value
                        }
                      ),
                  placeholder:
                    "Optional"
                }
              )
            ),

            materialForm.material_type ===
              "article" &&
              h(
                "label",
                null,
                "Article Content",
                h(
                  "textarea",
                  {
                    value:
                      materialForm.article_content,
                    onChange:
                      (e) =>
                        setMaterialForm(
                          {
                            ...materialForm,
                            article_content:
                              e.target.value
                          }
                        ),
                    rows: 8
                  }
                )
              ),

            h(
              "div",
              {
                className:
                  "modal-actions"
              },

              h(
                "button",
                {
                  type:
                    "button",
                  className:
                    "btn btn-secondary",
                  onClick:
                    () =>
                      setShowMaterialForm(
                        false
                      )
                },
                "Cancel"
              ),

              h(
                "button",
                {
                  type:
                    "submit",
                  className:
                    "btn btn-primary",
                  disabled:
                    busy
                },
                h(
                  Save,
                  { size: 16 }
                ),
                "Save Material"
              )
            )
          )
        )
      ),

    showQuizForm &&
      h(
        "div",
        {
          className:
            "modal-backdrop"
        },

        h(
          "div",
          {
            className:
              "modal-card"
          },

          h(
            "div",
            {
              className:
                "modal-header"
            },

            h(
              "h2",
              null,
              "Create Quiz"
            ),

            h(
              "button",
              {
                onClick: () =>
                  setShowQuizForm(
                    false
                  )
              },
              h(
                X,
                { size: 18 }
              )
            )
          ),

          h(
            "form",
            {
              className:
                "admin-form",
              onSubmit:
                saveQuiz
            },

            h(
              "label",
              null,
              "Quiz Title",
              h(
                "input",
                {
                  value:
                    quizForm.title,
                  onChange:
                    (e) =>
                      setQuizForm(
                        {
                          ...quizForm,
                          title:
                            e.target.value
                        }
                      ),
                  required:
                    true
                }
              )
            ),

            h(
              "label",
              null,
              "Passing Score (%)",
              h(
                "input",
                {
                  type:
                    "number",
                  min: 0,
                  max: 100,
                  value:
                    quizForm.passing_score,
                  onChange:
                    (e) =>
                      setQuizForm(
                        {
                          ...quizForm,
                          passing_score:
                            e.target.value
                        }
                      )
                }
              )
            ),

            h(
              "div",
              {
                className:
                  "modal-actions"
              },

              h(
                "button",
                {
                  type:
                    "button",
                  className:
                    "btn btn-secondary",
                  onClick:
                    () =>
                      setShowQuizForm(
                        false
                      )
                },
                "Cancel"
              ),

              h(
                "button",
                {
                  type:
                    "submit",
                  className:
                    "btn btn-primary"
                },
                "Create Quiz"
              )
            )
          )
        )
      )
  );
}

export default FacilitatorDashboard;