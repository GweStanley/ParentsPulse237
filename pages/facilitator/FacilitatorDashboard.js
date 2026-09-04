import React, {
  useEffect,
  useState
} from "react";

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
  FileText,
  Headphones,
  Video,
  Eye,
  ChevronRight,
  BarChart3,
  GraduationCap,
  Layers,
  RefreshCw,
  AlertCircle,
  PlayCircle,
  Tag,
  Target,
  Languages,
  Filter,
  Smartphone,
  Accessibility,
  BookMarked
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
  updateMaterial,
  deleteMaterial,
  getQuiz,
  createQuiz,
  updateQuiz,
  createQuestion,
  createOption,
  deleteQuestion,
  getParticipantProgress
} from "../../services/facilitatorService";

import "../../styles/facilitator.css";


/* =========================================================
   CREATE ELEMENT HELPER
========================================================= */

function h(type, props, ...children) {
  return React.createElement(
    type,
    props,
    ...children
  );
}


/* =========================================================
   LESSON DEFAULTS
========================================================= */

const EMPTY_LESSON = {
  title: "",
  description: "",

  content_type: "micro_learning",
  category: "parenting_skills",
  target_audience: "parent_caregiver",
  child_age_group: "all_ages",

  language: "en",
  difficulty_level: "introductory",

  estimated_minutes: 10,

  learning_objectives: "",
  tags: "",

  accessibility_features: "",
  delivery_channels: "web,mobile",

  thumbnail_url: "",

  status: "draft",
  is_featured: false
};


/* =========================================================
   MATERIAL DEFAULTS
========================================================= */

const EMPTY_MATERIAL = {
  title: "",
  description: "",
  material_type: "article",
  language: "en",

  file_url: "",
  external_url: "",
  article_content: "",

  thumbnail_url: "",

  display_order: 0,
  duration_seconds: "",

  is_published: false
};


/* =========================================================
   QUIZ DEFAULTS
========================================================= */

const EMPTY_QUIZ = {
  title: "",
  description: "",
  passing_score: 60,
  is_published: false
};


/* =========================================================
   QUESTION DEFAULTS
========================================================= */

const EMPTY_QUESTION = {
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
};


/* =========================================================
   OPTIONS
========================================================= */

const CONTENT_TYPES = [
  {
    value: "micro_learning",
    label: "Micro-learning",
    description: "Short, focused learning experience"
  },
  {
    value: "illustrated_lesson",
    label: "Illustrated Lesson",
    description: "Visual lesson with supporting graphics"
  },
  {
    value: "practical_activity",
    label: "Practical Activity",
    description: "Hands-on parenting activity"
  },
  {
    value: "audio_lesson",
    label: "Audio Lesson",
    description: "Audio-first learning experience"
  },
  {
    value: "video_lesson",
    label: "Video Lesson",
    description: "Video-based learning experience"
  },
  {
    value: "sms_tip",
    label: "SMS Parenting Tip",
    description: "Very short tip suitable for SMS"
  }
];


const CATEGORIES = [
  {
    value: "child_development",
    label: "Child Development"
  },
  {
    value: "positive_discipline",
    label: "Positive Discipline"
  },
  {
    value: "communication",
    label: "Communication"
  },
  {
    value: "emotional_wellbeing",
    label: "Emotional Wellbeing"
  },
  {
    value: "child_protection",
    label: "Child Protection"
  },
  {
    value: "parenting_skills",
    label: "Parenting Skills"
  },
  {
    value: "family_relationships",
    label: "Family Relationships"
  },
  {
    value: "health_and_wellbeing",
    label: "Health & Wellbeing"
  },
  {
    value: "digital_parenting",
    label: "Digital Parenting"
  },
  {
    value: "other",
    label: "Other"
  }
];


const TARGET_AUDIENCES = [
  {
    value: "parent_caregiver",
    label: "Parents & Caregivers"
  },
  {
    value: "new_parents",
    label: "New Parents"
  },
  {
    value: "caregivers",
    label: "Caregivers"
  },
  {
    value: "parents_of_school_age_children",
    label: "Parents of School-age Children"
  },
  {
    value: "all",
    label: "Everyone"
  }
];


const AGE_GROUPS = [
  {
    value: "all_ages",
    label: "All Ages"
  },
  {
    value: "expecting",
    label: "Expecting Parents"
  },
  {
    value: "0_2",
    label: "0–2 years"
  },
  {
    value: "3_5",
    label: "3–5 years"
  },
  {
    value: "6_9",
    label: "6–9 years"
  },
  {
    value: "10_12",
    label: "10–12 years"
  },
  {
    value: "13_17",
    label: "13–17 years"
  }
];


const LANGUAGES = [
  {
    value: "en",
    label: "English"
  },
  {
    value: "fr",
    label: "Français"
  },
  {
    value: "bilingual",
    label: "English + Français"
  }
];


const DIFFICULTIES = [
  {
    value: "introductory",
    label: "Introductory"
  },
  {
    value: "intermediate",
    label: "Intermediate"
  },
  {
    value: "advanced",
    label: "Advanced"
  }
];


const ACCESSIBILITY_OPTIONS = [
  {
    value: "low_literacy",
    label: "Low-literacy friendly"
  },
  {
    value: "audio_support",
    label: "Audio support"
  },
  {
    value: "visual_support",
    label: "Visual support"
  },
  {
    value: "simple_language",
    label: "Simple language"
  }
];


const DELIVERY_OPTIONS = [
  {
    value: "web",
    label: "Web"
  },
  {
    value: "mobile",
    label: "Mobile"
  },
  {
    value: "whatsapp",
    label: "WhatsApp"
  },
  {
    value: "sms",
    label: "SMS"
  },
  {
    value: "voice",
    label: "Voice"
  }
];


/* =========================================================
   HELPERS
========================================================= */

function formatStatus(status) {
  if (!status) {
    return "Draft";
  }

  return status
    .replace(/_/g, " ")
    .replace(/\b\w/g, function (letter) {
      return letter.toUpperCase();
    });
}


function formatDate(value) {
  if (!value) {
    return "—";
  }

  try {
    return new Date(value).toLocaleDateString(
      undefined,
      {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }
    );
  } catch {
    return "—";
  }
}


function formatLabel(value, list) {
  const item = list.find(function (entry) {
    return entry.value === value;
  });

  return item
    ? item.label
    : formatStatus(value);
}


function materialIcon(type) {
  if (type === "video") {
    return h(Video, {
      size: 18
    });
  }

  if (type === "audio") {
    return h(Headphones, {
      size: 18
    });
  }

  return h(FileText, {
    size: 18
  });
}


/* =========================================================
   FIELD COMPONENT
========================================================= */

function Field({
  label,
  required,
  help,
  children,
  className
}) {
  return h(
    "label",
    {
      className:
        "fp-field" +
        (className
          ? " " + className
          : "")
    },

    h(
      "span",
      {
        className: "fp-field-label"
      },

      label,

      required &&
        h(
          "span",
          {
            className: "fp-required"
          },
          " *"
        )
    ),

    children,

    help &&
      h(
        "span",
        {
          className: "fp-field-help"
        },
        help
      )
  );
}


/* =========================================================
   FORM SECTION
========================================================= */

function FormSection({
  number,
  icon,
  title,
  description,
  children
}) {
  return h(
    "section",
    {
      className: "fp-form-section"
    },

    h(
      "div",
      {
        className:
          "fp-form-section-heading"
      },

      h(
        "div",
        {
          className:
            "fp-form-section-number"
        },
        number
      ),

      h(
        "div",
        {
          className:
            "fp-form-section-icon"
        },
        icon
      ),

      h(
        "div",
        null,

        h(
          "h3",
          null,
          title
        ),

        h(
          "p",
          null,
          description
        )
      )
    ),

    h(
      "div",
      {
        className:
          "fp-form-section-body"
      },
      children
    )
  );
}


/* =========================================================
   STAFF LOGIN
========================================================= */

function StaffLogin({
  onDemo
}) {
  const {
    signInStaff
  } = useAuth();

  const [
    email,
    setEmail
  ] = useState("");

  const [
    password,
    setPassword
  ] = useState("");

  const [
    error,
    setError
  ] = useState("");

  const [
    busy,
    setBusy
  ] = useState(false);


  async function submit(event) {
    event.preventDefault();

    setBusy(true);
    setError("");

    try {
      if (
        typeof signInStaff !==
        "function"
      ) {
        setError(
          "Staff authentication is not configured yet."
        );

        return;
      }

      const result =
        await signInStaff(
          email.trim(),
          password
        );

      if (!result?.success) {
        setError(
          result?.error ||
          "Unable to sign in."
        );
      }
    } catch (err) {
      setError(
        err.message ||
        "Unable to sign in."
      );
    } finally {
      setBusy(false);
    }
  }


  return h(
    "div",
    {
      className:
        "facilitator-entry-page"
    },

    h(
      "div",
      {
        className:
          "facilitator-entry-shell"
      },

      h(
        "div",
        {
          className:
            "facilitator-entry-brand"
        },

        h(
          "div",
          {
            className:
              "facilitator-entry-icon"
          },
          h(
            GraduationCap,
            {
              size: 30
            }
          )
        ),

        h(
          "div",
          null,

          h(
            "span",
            {
              className:
                "dashboard-eyebrow"
            },
            "PARENTPULSE237"
          ),

          h(
            "h1",
            null,
            "Facilitator Portal"
          ),

          h(
            "p",
            null,
            "Create learning experiences, support parents and follow participant progress."
          )
        )
      ),


      h(
        "div",
        {
          className:
            "facilitator-entry-grid"
        },

        h(
          "div",
          {
            className:
              "facilitator-entry-intro"
          },

          h(
            "span",
            {
              className:
                "facilitator-entry-kicker"
            },
            "FACILITATOR WORKSPACE"
          ),

          h(
            "h2",
            null,
            "Support better parenting through learning."
          ),

          h(
            "p",
            null,
            "Manage lessons, learning materials, quizzes and participant engagement from one workspace."
          ),

          h(
            "div",
            {
              className:
                "facilitator-feature-list"
            },

            h(
              "div",
              null,
              h(
                CheckCircle,
                {
                  size: 18
                }
              ),
              h(
                "span",
                null,
                "Create structured learning content"
              )
            ),

            h(
              "div",
              null,
              h(
                CheckCircle,
                {
                  size: 18
                }
              ),
              h(
                "span",
                null,
                "Add video, audio and article materials"
              )
            ),

            h(
              "div",
              null,
              h(
                CheckCircle,
                {
                  size: 18
                }
              ),
              h(
                "span",
                null,
                "Build quizzes and assessments"
              )
            ),

            h(
              "div",
              null,
              h(
                CheckCircle,
                {
                  size: 18
                }
              ),
              h(
                "span",
                null,
                "Track participant learning progress"
              )
            )
          )
        ),


        h(
          "div",
          {
            className:
              "facilitator-login-card"
          },

          h(
            "div",
            {
              className:
                "facilitator-login-heading"
            },

            h(
              "span",
              null,
              "STAFF ACCESS"
            ),

            h(
              "h2",
              null,
              "Sign in"
            ),

            h(
              "p",
              null,
              "Use your facilitator account to access the workspace."
            )
          ),


          error &&
            h(
              "div",
              {
                className:
                  "fp-alert fp-alert-error"
              },

              h(
                AlertCircle,
                {
                  size: 17
                }
              ),

              h(
                "span",
                null,
                error
              )
            ),


          h(
            "form",
            {
              className:
                "fp-login-form",
              onSubmit:
                submit
            },

            h(
              Field,
              {
                label: "Email",
                required: true
              },

              h(
                "input",
                {
                  type: "email",
                  value: email,
                  onChange:
                    function (event) {
                      setEmail(
                        event.target.value
                      );
                    },
                  placeholder:
                    "facilitator@example.com",
                  autoComplete:
                    "username",
                  required: true
                }
              )
            ),

            h(
              Field,
              {
                label: "Password",
                required: true
              },

              h(
                "input",
                {
                  type: "password",
                  value: password,
                  onChange:
                    function (event) {
                      setPassword(
                        event.target.value
                      );
                    },
                  placeholder:
                    "Enter password",
                  autoComplete:
                    "current-password",
                  required: true
                }
              )
            ),

            h(
              "button",
              {
                className:
                  "fp-primary-button fp-login-button",
                type: "submit",
                disabled: busy
              },

              busy
                ? "Signing in..."
                : "Sign In",

              !busy &&
                h(
                  ChevronRight,
                  {
                    size: 18
                  }
                )
            )
          ),


          onDemo &&
            h(
              "button",
              {
                className:
                  "fp-demo-button",
                type: "button",
                onClick:
                  onDemo
              },
              "Preview facilitator workspace"
            )
        )
      )
    )
  );
}


/* =========================================================
   STATUS BAR
========================================================= */

function StatusBar({
  label,
  value,
  total
}) {
  const percentage =
    total > 0
      ? Math.round(
          (value / total) * 100
        )
      : 0;

  return h(
    "div",
    {
      className:
        "fp-status-bar-row"
    },

    h(
      "div",
      {
        className:
          "fp-status-bar-label"
      },

      h(
        "span",
        null,
        label
      ),

      h(
        "strong",
        null,
        value
      )
    ),

    h(
      "div",
      {
        className:
          "fp-status-bar-track"
      },

      h(
        "div",
        {
          className:
            "fp-status-bar-fill",
          style: {
            width:
              `${percentage}%`
          }
        }
      )
    )
  );
}


/* =========================================================
   MODAL
========================================================= */

function Modal({
  title,
  subtitle,
  onClose,
  children,
  wide
}) {
  return h(
    "div",
    {
      className:
        "fp-modal-backdrop",

      onMouseDown:
        function (event) {
          if (
            event.target ===
            event.currentTarget
          ) {
            onClose();
          }
        }
    },

    h(
      "div",
      {
        className:
          "fp-modal-card" +
          (wide
            ? " fp-modal-wide"
            : "")
      },

      h(
        "div",
        {
          className:
            "fp-modal-header"
        },

        h(
          "div",
          null,

          h(
            "span",
            {
              className:
                "fp-modal-kicker"
            },
            "PARENTPULSE237"
          ),

          h(
            "h2",
            null,
            title
          ),

          subtitle &&
            h(
              "p",
              null,
              subtitle
            )
        ),

        h(
          "button",
          {
            type: "button",
            className:
              "fp-icon-button",
            onClick:
              onClose,
            title:
              "Close"
          },

          h(
            X,
            {
              size: 19
            }
          )
        )
      ),

      children
    )
  );
}


/* =========================================================
   MAIN DASHBOARD
========================================================= */

function FacilitatorDashboard() {
  const auth =
    useAuth();

  const {
    user,
    profile,
    isAuthenticated,
    isFacilitator,
    logout
  } = auth;


  const [
    demoMode,
    setDemoMode
  ] = useState(false);

  const [
    facilitator,
    setFacilitator
  ] = useState(null);

  const [
    lessons,
    setLessons
  ] = useState([]);

  const [
    participants,
    setParticipants
  ] = useState([]);

  const [
    activeTab,
    setActiveTab
  ] = useState("overview");

  const [
    selectedLesson,
    setSelectedLesson
  ] = useState(null);

  const [
    materials,
    setMaterials
  ] = useState([]);

  const [
    quiz,
    setQuiz
  ] = useState(null);


  const [
    showLessonForm,
    setShowLessonForm
  ] = useState(false);

  const [
    showMaterialForm,
    setShowMaterialForm
  ] = useState(false);

  const [
    showQuizForm,
    setShowQuizForm
  ] = useState(false);

  const [
    showQuestionForm,
    setShowQuestionForm
  ] = useState(false);


  const [
    editingMaterial,
    setEditingMaterial
  ] = useState(null);


  const [
    busy,
    setBusy
  ] = useState(false);

  const [
    loadingData,
    setLoadingData
  ] = useState(false);

  const [
    error,
    setError
  ] = useState("");

  const [
    notice,
    setNotice
  ] = useState("");


  const [
    lessonForm,
    setLessonForm
  ] = useState({
    ...EMPTY_LESSON
  });

  const [
    materialForm,
    setMaterialForm
  ] = useState({
    ...EMPTY_MATERIAL
  });

  const [
    quizForm,
    setQuizForm
  ] = useState({
    ...EMPTY_QUIZ
  });

  const [
    questionForm,
    setQuestionForm
  ] = useState({
    ...EMPTY_QUESTION
  });


  function showError(message) {
    setError(
      message ||
      "Something went wrong."
    );

    setNotice("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }


  function showSuccess(message) {
    setNotice(message);
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    window.setTimeout(
      function () {
        setNotice("");
      },
      4000
    );
  }


  /* =======================================================
     LOAD DATA
  ======================================================= */

  async function loadData() {
    if (!user?.id) {
      return;
    }

    setLoadingData(true);
    setError("");

    try {
      const [
        facilitatorData,
        lessonData
      ] = await Promise.all([
        getMyFacilitator(
          user.id
        ),

        getMyLessons(
          user.id
        )
      ]);

      setFacilitator(
        facilitatorData
      );

      setLessons(
        lessonData || []
      );

      const lessonIds =
        (lessonData || []).map(
          function (lesson) {
            return lesson.id;
          }
        );

      if (
        lessonIds.length
      ) {
        const progress =
          await getParticipantProgress(
            lessonIds
          );

        setParticipants(
          progress || []
        );
      } else {
        setParticipants([]);
      }
    } catch (err) {
      showError(
        err.message
      );
    } finally {
      setLoadingData(false);
    }
  }


  useEffect(
    function () {
      if (
        isAuthenticated &&
        isFacilitator &&
        user?.id
      ) {
        loadData();
      }
    },
    [
      isAuthenticated,
      isFacilitator,
      user?.id
    ]
  );


  /* =======================================================
     LESSONS
  ======================================================= */

  function openNewLesson() {
    setLessonForm({
      ...EMPTY_LESSON
    });

    setSelectedLesson(null);
    setShowLessonForm(true);
  }


  function openEditLesson(
    lesson
  ) {
    setLessonForm({
      title:
        lesson.title || "",

      description:
        lesson.description || "",

      content_type:
        lesson.content_type ||
        "micro_learning",

      category:
        lesson.category ||
        "parenting_skills",

      target_audience:
        lesson.target_audience ||
        "parent_caregiver",

      child_age_group:
        lesson.child_age_group ||
        "all_ages",

      language:
        lesson.language ||
        "en",

      difficulty_level:
        lesson.difficulty_level ||
        "introductory",

      estimated_minutes:
        lesson.estimated_minutes ||
        10,

      learning_objectives:
        lesson.learning_objectives ||
        "",

      tags:
        lesson.tags ||
        "",

      accessibility_features:
        lesson.accessibility_features ||
        "",

      delivery_channels:
        lesson.delivery_channels ||
        "web,mobile",

      thumbnail_url:
        lesson.thumbnail_url ||
        "",

      status:
        lesson.status ||
        "draft",

      is_featured:
        Boolean(
          lesson.is_featured
        )
    });

    setSelectedLesson(
      lesson
    );

    setShowLessonForm(true);
  }


  function updateLessonField(
    field,
    value
  ) {
    setLessonForm(
      function (current) {
        return {
          ...current,
          [field]: value
        };
      }
    );
  }


  function toggleLessonArrayValue(
    field,
    value
  ) {
    setLessonForm(
      function (current) {
        const existing =
          current[field]
            ? current[field]
                .split(",")
                .map(
                  function (item) {
                    return item.trim();
                  }
                )
                .filter(Boolean)
            : [];

        const hasValue =
          existing.includes(value);

        const next =
          hasValue
            ? existing.filter(
                function (item) {
                  return item !== value;
                }
              )
            : [
                ...existing,
                value
              ];

        return {
          ...current,
          [field]:
            next.join(",")
        };
      }
    );
  }


  async function saveLesson(
    event
  ) {
    event.preventDefault();

    if (!user?.id) {
      showError(
        "Please sign in as a facilitator before saving a lesson."
      );

      return;
    }

    if (
      !lessonForm.title.trim()
    ) {
      showError(
        "Lesson title is required."
      );

      return;
    }

    setBusy(true);

    try {
      const values = {
        ...lessonForm,

        title:
          lessonForm.title.trim(),

        description:
          lessonForm.description.trim(),

        estimated_minutes:
          Number(
            lessonForm.estimated_minutes ||
            10
          ),

        learning_objectives:
          lessonForm.learning_objectives.trim(),

        tags:
          lessonForm.tags.trim(),

        accessibility_features:
          lessonForm.accessibility_features.trim(),

        delivery_channels:
          lessonForm.delivery_channels.trim(),

        thumbnail_url:
          lessonForm.thumbnail_url.trim()
      };


      if (
        selectedLesson
      ) {
        await updateLesson(
          selectedLesson.id,
          values
        );

        showSuccess(
          "Lesson updated successfully."
        );
      } else {
        await createLesson(
          user.id,
          values
        );

        showSuccess(
          "Lesson created successfully."
        );
      }


      setShowLessonForm(
        false
      );

      setSelectedLesson(null);

      await loadData();

    } catch (err) {
      showError(
        err.message
      );
    } finally {
      setBusy(false);
    }
  }


  async function removeLesson(
    lesson
  ) {
    const confirmed =
      window.confirm(
        `Delete "${lesson.title}"? This action cannot be undone.`
      );

    if (!confirmed) {
      return;
    }

    setBusy(true);

    try {
      await deleteLesson(
        lesson.id
      );

      if (
        selectedLesson?.id ===
        lesson.id
      ) {
        setSelectedLesson(null);
        setMaterials([]);
        setQuiz(null);
      }

      showSuccess(
        "Lesson deleted successfully."
      );

      await loadData();

    } catch (err) {
      showError(
        err.message
      );
    } finally {
      setBusy(false);
    }
  }


  async function selectLesson(
    lesson
  ) {
    setSelectedLesson(
      lesson
    );

    setMaterials([]);
    setQuiz(null);
    setError("");

    try {
      const [
        materialData,
        quizData
      ] = await Promise.all([
        getLessonMaterials(
          lesson.id
        ),

        getQuiz(
          lesson.id
        )
      ]);

      setMaterials(
        materialData || []
      );

      setQuiz(
        quizData || null
      );
    } catch (err) {
      showError(
        err.message
      );
    }
  }


  /* =======================================================
     MATERIALS
  ======================================================= */

  function openNewMaterial() {
    setEditingMaterial(null);

    setMaterialForm({
      ...EMPTY_MATERIAL,

      display_order:
        materials.length
    });

    setShowMaterialForm(
      true
    );
  }


  function openEditMaterial(
    material
  ) {
    setEditingMaterial(
      material
    );

    setMaterialForm({
      title:
        material.title || "",

      description:
        material.description || "",

      material_type:
        material.material_type ||
        "article",

      language:
        material.language ||
        "en",

      file_url:
        material.file_url || "",

      external_url:
        material.external_url || "",

      article_content:
        material.article_content || "",

      thumbnail_url:
        material.thumbnail_url || "",

      display_order:
        material.display_order ??
        0,

      duration_seconds:
        material.duration_seconds ||
        "",

      is_published:
        Boolean(
          material.is_published
        )
    });

    setShowMaterialForm(
      true
    );
  }


  async function saveMaterial(
    event
  ) {
    event.preventDefault();

    if (!selectedLesson) {
      showError(
        "Select a lesson first."
      );

      return;
    }

    if (
      !materialForm.title.trim()
    ) {
      showError(
        "Material title is required."
      );

      return;
    }

    setBusy(true);

    try {
      const values = {
        ...materialForm,

        title:
          materialForm.title.trim(),

        description:
          materialForm.description.trim(),

        display_order:
          Number(
            materialForm.display_order ||
            0
          ),

        duration_seconds:
          materialForm.duration_seconds
            ? Number(
                materialForm.duration_seconds
              )
            : null
      };

      if (
        editingMaterial
      ) {
        await updateMaterial(
          editingMaterial.id,
          values
        );

        showSuccess(
          "Learning material updated."
        );
      } else {
        await addMaterial(
          selectedLesson.id,
          values
        );

        showSuccess(
          "Learning material added."
        );
      }


      const refreshed =
        await getLessonMaterials(
          selectedLesson.id
        );

      setMaterials(
        refreshed || []
      );

      setShowMaterialForm(
        false
      );

      setEditingMaterial(
        null
      );

      setMaterialForm({
        ...EMPTY_MATERIAL
      });

    } catch (err) {
      showError(
        err.message
      );
    } finally {
      setBusy(false);
    }
  }


  async function removeMaterial(
    material
  ) {
    const confirmed =
      window.confirm(
        `Delete "${material.title}"?`
      );

    if (!confirmed) {
      return;
    }

    try {
      await deleteMaterial(
        material.id
      );

      setMaterials(
        function (current) {
          return current.filter(
            function (item) {
              return (
                item.id !==
                material.id
              );
            }
          );
        }
      );

      showSuccess(
        "Material deleted."
      );
    } catch (err) {
      showError(
        err.message
      );
    }
  }


  /* =======================================================
     QUIZ
  ======================================================= */

  function openQuizForm() {
    setQuizForm({
      title:
        quiz?.title || "",

      description:
        quiz?.description || "",

      passing_score:
        quiz?.passing_score ??
        60,

      is_published:
        Boolean(
          quiz?.is_published
        )
    });

    setShowQuizForm(
      true
    );
  }


  async function saveQuiz(
    event
  ) {
    event.preventDefault();

    if (!selectedLesson) {
      showError(
        "Select a lesson first."
      );

      return;
    }

    setBusy(true);

    try {
      const values = {
        ...quizForm,

        title:
          quizForm.title.trim(),

        description:
          quizForm.description.trim(),

        passing_score:
          Number(
            quizForm.passing_score
          )
      };

      let savedQuiz;

      if (quiz?.id) {
        savedQuiz =
          await updateQuiz(
            quiz.id,
            values
          );
      } else {
        savedQuiz =
          await createQuiz(
            selectedLesson.id,
            values
          );
      }

      setQuiz(
        savedQuiz
      );

      setShowQuizForm(
        false
      );

      showSuccess(
        quiz?.id
          ? "Quiz updated."
          : "Quiz created."
      );

    } catch (err) {
      showError(
        err.message
      );
    } finally {
      setBusy(false);
    }
  }


  /* =======================================================
     QUESTIONS
  ======================================================= */

  function openQuestionForm() {
    setQuestionForm({
      ...EMPTY_QUESTION
    });

    setShowQuestionForm(
      true
    );
  }


  async function addQuizQuestion(
    event
  ) {
    event.preventDefault();

    if (!quiz?.id) {
      showError(
        "Create a quiz first."
      );

      return;
    }

    if (
      !questionForm.question_text.trim()
    ) {
      showError(
        "Question text is required."
      );

      return;
    }

    const validOptions =
      questionForm.options.filter(
        function (option) {
          return option.trim();
        }
      );

    if (
      validOptions.length < 2
    ) {
      showError(
        "Add at least two answer options."
      );

      return;
    }

    setBusy(true);

    try {
      const question =
        await createQuestion(
          quiz.id,
          {
            question_text:
              questionForm.question_text.trim(),

            explanation:
              questionForm.explanation.trim(),

            points:
              Number(
                questionForm.points
              ),

            display_order:
              (
                quiz.questions ||
                []
              ).length
          }
        );


      for (
        let index = 0;
        index <
        questionForm.options.length;
        index += 1
      ) {
        const text =
          questionForm.options[
            index
          ].trim();

        if (!text) {
          continue;
        }

        await createOption(
          question.id,
          {
            option_text:
              text,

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

      setQuiz(
        refreshed
      );

      setQuestionForm({
        ...EMPTY_QUESTION
      });

      setShowQuestionForm(
        false
      );

      showSuccess(
        "Question added to quiz."
      );

    } catch (err) {
      showError(
        err.message
      );
    } finally {
      setBusy(false);
    }
  }


  async function removeQuestion(
    question
  ) {
    const confirmed =
      window.confirm(
        "Delete this quiz question?"
      );

    if (!confirmed) {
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

      setQuiz(
        refreshed
      );

      showSuccess(
        "Question deleted."
      );

    } catch (err) {
      showError(
        err.message
      );
    }
  }


  /* =======================================================
     COUNTERS
  ======================================================= */

  const publishedCount =
    lessons.filter(
      function (lesson) {
        return (
          lesson.status ===
          "published"
        );
      }
    ).length;


  const draftCount =
    lessons.filter(
      function (lesson) {
        return (
          lesson.status ===
          "draft"
        );
      }
    ).length;


  const reviewCount =
    lessons.filter(
      function (lesson) {
        return (
          lesson.status ===
          "pending_review"
        );
      }
    ).length;


  const totalActivities =
    participants.length;


  /* =======================================================
     LOGIN
  ======================================================= */

  if (
    !isAuthenticated &&
    !demoMode
  ) {
    return h(
      StaffLogin,
      {
        onDemo:
          function () {
            setDemoMode(
              true
            );
          }
      }
    );
  }


  /* =======================================================
     DASHBOARD
  ======================================================= */

  return h(
    "div",
    {
      className:
        "facilitator-portal"
    },

    h(
      "div",
      {
        className:
          "fp-dashboard"
      },


      /* ===================================================
         SIDEBAR
      =================================================== */

      h(
        "aside",
        {
          className:
            "fp-sidebar"
        },

        h(
          "div",
          {
            className:
              "fp-sidebar-brand"
          },

          h(
            "div",
            {
              className:
                "fp-sidebar-brand-icon"
            },

            h(
              GraduationCap,
              {
                size: 23
              }
            )
          ),

          h(
            "div",
            null,

            h(
              "strong",
              null,
              "Facilitator"
            ),

            h(
              "span",
              null,
              "ParentPulse237"
            )
          )
        ),


        h(
          "div",
          {
            className:
              "fp-sidebar-user"
          },

          h(
            "div",
            {
              className:
                "fp-avatar"
            },

            (
              profile?.full_name ||
              "F"
            )
              .charAt(0)
              .toUpperCase()
          ),

          h(
            "div",
            null,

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
              "Learning Facilitator"
            )
          )
        ),


        h(
          "nav",
          {
            className:
              "fp-sidebar-nav"
          },

          h(
            "button",
            {
              className:
                activeTab ===
                "overview"
                  ? "active"
                  : "",

              onClick:
                function () {
                  setActiveTab(
                    "overview"
                  );
                }
            },

            h(
              BarChart3,
              {
                size: 18
              }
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

              onClick:
                function () {
                  setActiveTab(
                    "lessons"
                  );
                }
            },

            h(
              BookOpen,
              {
                size: 18
              }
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

              onClick:
                function () {
                  setActiveTab(
                    "participants"
                  );
                }
            },

            h(
              Users,
              {
                size: 18
              }
            ),

            "Participants"
          )
        ),


        h(
          "div",
          {
            className:
              "fp-sidebar-footer"
          },

          h(
            "button",
            {
              className:
                "fp-sidebar-action",
              onClick:
                loadData,
              disabled:
                loadingData
            },

            h(
              RefreshCw,
              {
                size: 17,
                className:
                  loadingData
                    ? "fp-spin"
                    : ""
              }
            ),

            "Refresh"
          ),


          isAuthenticated &&
            typeof logout ===
              "function" &&

            h(
              "button",
              {
                className:
                  "fp-sidebar-action fp-logout",
                onClick:
                  logout
              },

              h(
                LogOut,
                {
                  size: 17
                }
              ),

              "Sign Out"
            ),


          demoMode &&

            h(
              "button",
              {
                className:
                  "fp-sidebar-action fp-demo-exit",

                onClick:
                  function () {
                    setDemoMode(
                      false
                    );
                  }
              },

              "Exit Preview"
            )
        )
      ),


      /* ===================================================
         MAIN
      =================================================== */

      h(
        "main",
        {
          className:
            "fp-main"
        },


        h(
          "header",
          {
            className:
              "fp-header"
          },

          h(
            "div",
            null,

            h(
              "span",
              {
                className:
                  "fp-eyebrow"
              },
              "FACILITATOR WORKSPACE"
            ),

            h(
              "h1",
              null,
              "Welcome, ",
              profile?.full_name ||
              "Facilitator"
            ),

            h(
              "p",
              null,
              "Create, manage and improve learning experiences for parents."
            )
          ),

          h(
            "div",
            {
              className:
                "fp-header-status"
            },

            h(
              "span",
              {
                className:
                  demoMode
                    ? "fp-status-pill fp-status-demo"
                    : "fp-status-pill fp-status-live"
              },

              demoMode
                ? "Preview Mode"
                : "Workspace Active"
            )
          )
        ),


        notice &&

          h(
            "div",
            {
              className:
                "fp-alert fp-alert-success"
            },

            h(
              CheckCircle,
              {
                size: 18
              }
            ),

            h(
              "span",
              null,
              notice
            )
          ),


        error &&

          h(
            "div",
            {
              className:
                "fp-alert fp-alert-error"
            },

            h(
              AlertCircle,
              {
                size: 18
              }
            ),

            h(
              "span",
              null,
              error
            )
          ),


        loadingData &&

          h(
            "div",
            {
              className:
                "fp-loading-bar"
            }
          ),


        /* =================================================
           OVERVIEW
        ================================================= */

        activeTab ===
          "overview" &&

          h(
            "section",
            {
              className:
                "fp-tab"
            },

            h(
              "div",
              {
                className:
                  "fp-stat-grid"
              },

              h(
                "div",
                {
                  className:
                    "fp-stat-card"
                },

                h(
                  "div",
                  {
                    className:
                      "fp-stat-icon"
                  },

                  h(
                    BookOpen,
                    {
                      size: 21
                    }
                  )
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
                    "fp-stat-card"
                },

                h(
                  "div",
                  {
                    className:
                      "fp-stat-icon"
                  },

                  h(
                    CheckCircle,
                    {
                      size: 21
                    }
                  )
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
                    "fp-stat-card"
                },

                h(
                  "div",
                  {
                    className:
                      "fp-stat-icon"
                  },

                  h(
                    Clock,
                    {
                      size: 21
                    }
                  )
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
                    "fp-stat-card"
                },

                h(
                  "div",
                  {
                    className:
                      "fp-stat-icon"
                  },

                  h(
                    Users,
                    {
                      size: 21
                    }
                  )
                ),

                h(
                  "strong",
                  null,
                  totalActivities
                ),

                h(
                  "span",
                  null,
                  "Learning activities"
                )
              )
            ),


            h(
              "div",
              {
                className:
                  "fp-overview-grid"
              },

              h(
                "div",
                {
                  className:
                    "fp-panel"
                },

                h(
                  "div",
                  {
                    className:
                      "fp-panel-header"
                  },

                  h(
                    "div",
                    null,

                    h(
                      "span",
                      {
                        className:
                          "fp-panel-kicker"
                      },
                      "CONTENT"
                    ),

                    h(
                      "h2",
                      null,
                      "Lesson activity"
                    )
                  ),

                  h(
                    "button",
                    {
                      className:
                        "fp-primary-button fp-small-button",

                      onClick:
                        function () {
                          setActiveTab(
                            "lessons"
                          );
                        }
                    },

                    "Manage lessons",

                    h(
                      ChevronRight,
                      {
                        size: 15
                      }
                    )
                  )
                ),

                h(
                  "div",
                  {
                    className:
                      "fp-status-bars"
                  },

                  h(
                    StatusBar,
                    {
                      label:
                        "Published",
                      value:
                        publishedCount,
                      total:
                        lessons.length
                    }
                  ),

                  h(
                    StatusBar,
                    {
                      label:
                        "Pending Review",
                      value:
                        reviewCount,
                      total:
                        lessons.length
                    }
                  ),

                  h(
                    StatusBar,
                    {
                      label:
                        "Draft",
                      value:
                        draftCount,
                      total:
                        lessons.length
                    }
                  )
                )
              ),


              h(
                "div",
                {
                  className:
                    "fp-panel"
                },

                h(
                  "div",
                  {
                    className:
                      "fp-panel-header"
                  },

                  h(
                    "div",
                    null,

                    h(
                      "span",
                      {
                        className:
                          "fp-panel-kicker"
                      },
                      "PLATFORM"
                    ),

                    h(
                      "h2",
                      null,
                      "Content system"
                    )
                  )
                ),

                h(
                  "div",
                  {
                    className:
                      "fp-feature-grid"
                  },

                  h(
                    "div",
                    null,

                    h(
                      Layers,
                      {
                        size: 18
                      }
                    ),

                    h(
                      "strong",
                      null,
                      "Structured"
                    ),

                    h(
                      "span",
                      null,
                      "Lessons are classified for future discovery."
                    )
                  ),

                  h(
                    "div",
                    null,

                    h(
                      Filter,
                      {
                        size: 18
                      }
                    ),

                    h(
                      "strong",
                      null,
                      "Filterable"
                    ),

                    h(
                      "span",
                      null,
                      "Parents can later discover content by need and age."
                    )
                  ),

                  h(
                    "div",
                    null,

                    h(
                      Languages,
                      {
                        size: 18
                      }
                    ),

                    h(
                      "strong",
                      null,
                      "Bilingual"
                    ),

                    h(
                      "span",
                      null,
                      "English, French and bilingual content are supported."
                    )
                  ),

                  h(
                    "div",
                    null,

                    h(
                      Accessibility,
                      {
                        size: 18
                      }
                    ),

                    h(
                      "strong",
                      null,
                      "Inclusive"
                    ),

                    h(
                      "span",
                      null,
                      "Accessibility metadata can guide future recommendations."
                    )
                  )
                )
              )
            )
          ),


        /* =================================================
           LESSONS
        ================================================= */

        activeTab ===
          "lessons" &&

          h(
            "section",
            {
              className:
                "fp-tab"
            },

            h(
              "div",
              {
                className:
                  "fp-section-heading"
              },

              h(
                "div",
                null,

                h(
                  "span",
                  {
                    className:
                      "fp-panel-kicker"
                  },
                  "CONTENT LIBRARY"
                ),

                h(
                  "h2",
                  null,
                  "My Lessons"
                ),

                h(
                  "p",
                  null,
                  "Create and manage structured learning experiences for ParentPulse237."
                )
              ),

              h(
                "button",
                {
                  className:
                    "fp-primary-button",

                  onClick:
                    openNewLesson
                },

                h(
                  Plus,
                  {
                    size: 17
                  }
                ),

                "Create Lesson"
              )
            ),


            lessons.length ===
              0 &&

              h(
                "div",
                {
                  className:
                    "fp-empty-state"
                },

                h(
                  "div",
                  {
                    className:
                      "fp-empty-icon"
                  },

                  h(
                    BookOpen,
                    {
                      size: 28
                    }
                  )
                ),

                h(
                  "h3",
                  null,
                  "No lessons yet"
                ),

                h(
                  "p",
                  null,
                  "Create your first structured parenting lesson to begin building the learning library."
                ),

                h(
                  "button",
                  {
                    className:
                      "fp-primary-button",
                    onClick:
                      openNewLesson
                  },

                  h(
                    Plus,
                    {
                      size: 17
                    }
                  ),

                  "Create Your First Lesson"
                )
              ),


            lessons.length >
              0 &&

              h(
                "div",
                {
                  className:
                    "fp-lesson-grid"
                },

                lessons.map(
                  function (
                    lesson
                  ) {
                    return h(
                      "article",
                      {
                        className:
                          "fp-lesson-card",

                        key:
                          lesson.id
                      },

                      h(
                        "div",
                        {
                          className:
                            "fp-lesson-card-top"
                        },

                        lesson.thumbnail_url
                          ? h(
                              "img",
                              {
                                src:
                                  lesson.thumbnail_url,
                                alt:
                                  lesson.title,
                                className:
                                  "fp-lesson-thumbnail"
                              }
                            )
                          : h(
                              "div",
                              {
                                className:
                                  "fp-lesson-placeholder"
                              },

                              h(
                                BookOpen,
                                {
                                  size: 28
                                }
                              )
                            )
                      ),


                      h(
                        "div",
                        {
                          className:
                            "fp-lesson-card-body"
                        },

                        h(
                          "div",
                          {
                            className:
                              "fp-lesson-card-status-row"
                          },

                          h(
                            "span",
                            {
                              className:
                                "fp-status-tag"
                            },

                            formatStatus(
                              lesson.status
                            )
                          ),

                          lesson.is_featured &&
                            h(
                              "span",
                              {
                                className:
                                  "fp-featured-tag"
                              },
                              "Featured"
                            )
                        ),


                        h(
                          "h3",
                          null,
                          lesson.title
                        ),


                        h(
                          "p",
                          {
                            className:
                              "fp-lesson-description"
                          },
                          lesson.description ||
                          "No description provided."
                        ),


                        h(
                          "div",
                          {
                            className:
                              "fp-lesson-meta"
                          },

                          h(
                            "span",
                            null,

                            h(
                              BookMarked,
                              {
                                size: 14
                              }
                            ),

                            formatLabel(
                              lesson.category,
                              CATEGORIES
                            )
                          ),

                          h(
                            "span",
                            null,

                            h(
                              Clock,
                              {
                                size: 14
                              }
                            ),

                            `${lesson.estimated_minutes || 0} min`
                          ),

                          h(
                            "span",
                            null,

                            h(
                              Languages,
                              {
                                size: 14
                              }
                            ),

                            formatLabel(
                              lesson.language,
                              LANGUAGES
                            )
                          )
                        ),


                        h(
                          "div",
                          {
                            className:
                              "fp-lesson-classification"
                          },

                          h(
                            "span",
                            null,
                            formatLabel(
                              lesson.content_type,
                              CONTENT_TYPES
                            )
                          ),

                          h(
                            "span",
                            null,
                            formatLabel(
                              lesson.child_age_group,
                              AGE_GROUPS
                            )
                          )
                        ),


                        h(
                          "div",
                          {
                            className:
                              "fp-lesson-card-actions"
                          },

                          h(
                            "button",
                            {
                              className:
                                "fp-secondary-button",
                              onClick:
                                function () {
                                  selectLesson(
                                    lesson
                                  );
                                }
                            },

                            h(
                              Eye,
                              {
                                size: 15
                              }
                            ),

                            "Manage"
                          ),

                          h(
                            "button",
                            {
                              className:
                                "fp-icon-button",
                              onClick:
                                function () {
                                  openEditLesson(
                                    lesson
                                  );
                                },
                              title:
                                "Edit lesson"
                            },

                            h(
                              Edit3,
                              {
                                size: 16
                              }
                            )
                          ),

                          h(
                            "button",
                            {
                              className:
                                "fp-icon-button fp-danger",
                              onClick:
                                function () {
                                  removeLesson(
                                    lesson
                                  );
                                },
                              title:
                                "Delete lesson"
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
                    );
                  }
                )
              ),


            selectedLesson &&

              h(
                "div",
                {
                  className:
                    "fp-editor-panel"
                },

                h(
                  "div",
                  {
                    className:
                      "fp-editor-header"
                  },

                  h(
                    "div",
                    null,

                    h(
                      "span",
                      {
                        className:
                          "fp-panel-kicker"
                      },
                      "LESSON EDITOR"
                    ),

                    h(
                      "h2",
                      null,
                      selectedLesson.title
                    ),

                    h(
                      "p",
                      null,
                      "Manage the learning resources and assessment attached to this lesson."
                    )
                  ),

                  h(
                    "button",
                    {
                      className:
                        "fp-icon-button",

                      onClick:
                        function () {
                          setSelectedLesson(
                            null
                          );

                          setMaterials([]);
                          setQuiz(null);
                        }
                    },

                    h(
                      X,
                      {
                        size: 18
                      }
                    )
                  )
                ),


                h(
                  "div",
                  {
                    className:
                      "fp-editor-section"
                  },

                  h(
                    "div",
                    {
                      className:
                        "fp-editor-section-header"
                    },

                    h(
                      "div",
                      null,

                      h(
                        "h3",
                        null,
                        "Learning Materials"
                      ),

                      h(
                        "p",
                        null,
                        "Add the resources parents will use inside this lesson."
                      )
                    ),

                    h(
                      "button",
                      {
                        className:
                          "fp-primary-button fp-small-button",
                        onClick:
                          openNewMaterial
                      },

                      h(
                        Plus,
                        {
                          size: 15
                        }
                      ),

                      "Add Material"
                    )
                  ),


                  materials.length ===
                    0 &&

                    h(
                      "div",
                      {
                        className:
                          "fp-editor-empty"
                      },

                      h(
                        FileText,
                        {
                          size: 20
                        }
                      ),

                      "No materials have been added yet."
                    ),


                  materials.map(
                    function (
                      material
                    ) {
                      return h(
                        "div",
                        {
                          className:
                            "fp-material-item",
                          key:
                            material.id
                        },

                        h(
                          "div",
                          {
                            className:
                              "fp-material-icon"
                          },

                          materialIcon(
                            material.material_type
                          )
                        ),

                        h(
                          "div",
                          {
                            className:
                              "fp-material-content"
                          },

                          h(
                            "strong",
                            null,
                            material.title
                          ),

                          h(
                            "div",
                            {
                              className:
                                "fp-material-meta"
                            },

                            formatStatus(
                              material.material_type
                            ),

                            " · ",

                            formatLabel(
                              material.language,
                              LANGUAGES
                            ),

                            " · ",

                            material.is_published
                              ? "Published"
                              : "Draft"
                          )
                        ),

                        h(
                          "div",
                          {
                            className:
                              "fp-material-actions"
                          },

                          h(
                            "button",
                            {
                              className:
                                "fp-icon-button",
                              onClick:
                                function () {
                                  openEditMaterial(
                                    material
                                  );
                                }
                            },

                            h(
                              Edit3,
                              {
                                size: 16
                              }
                            )
                          ),

                          h(
                            "button",
                            {
                              className:
                                "fp-icon-button fp-danger",
                              onClick:
                                function () {
                                  removeMaterial(
                                    material
                                  );
                                }
                            },

                            h(
                              Trash2,
                              {
                                size: 16
                              }
                            )
                          )
                        )
                      );
                    }
                  )
                ),


                h(
                  "div",
                  {
                    className:
                      "fp-editor-section"
                  },

                  h(
                    "div",
                    {
                      className:
                        "fp-editor-section-header"
                    },

                    h(
                      "div",
                      null,

                      h(
                        "h3",
                        null,
                        "Lesson Quiz"
                      ),

                      h(
                        "p",
                        null,
                        "Test understanding and reinforce learning."
                      )
                    ),

                    !quiz &&

                      h(
                        "button",
                        {
                          className:
                            "fp-primary-button fp-small-button",
                          onClick:
                            openQuizForm
                        },

                        h(
                          Plus,
                          {
                            size: 15
                          }
                        ),

                        "Create Quiz"
                      )
                  ),


                  !quiz &&

                    h(
                      "div",
                      {
                        className:
                          "fp-editor-empty"
                      },

                      h(
                        ClipboardList,
                        {
                          size: 20
                        }
                      ),

                      "No quiz has been created for this lesson."
                    ),


                  quiz &&

                    h(
                      React.Fragment,
                      null,

                      h(
                        "div",
                        {
                          className:
                            "fp-quiz-card"
                        },

                        h(
                          "div",
                          {
                            className:
                              "fp-quiz-icon"
                          },

                          h(
                            ClipboardList,
                            {
                              size: 22
                            }
                          )
                        ),

                        h(
                          "div",
                          {
                            className:
                              "fp-quiz-content"
                          },

                          h(
                            "strong",
                            null,
                            quiz.title
                          ),

                          h(
                            "span",
                            null,
                            `${quiz.questions?.length || 0} questions · Passing score ${quiz.passing_score || 60}%`
                          )
                        ),

                        h(
                          "button",
                          {
                            className:
                              "fp-icon-button",
                            onClick:
                              openQuizForm
                          },

                          h(
                            Edit3,
                            {
                              size: 16
                            }
                          )
                        )
                      ),


                      h(
                        "div",
                        {
                          className:
                            "fp-question-header"
                        },

                        h(
                          "h4",
                          null,
                          "Questions"
                        ),

                        h(
                          "button",
                          {
                            className:
                              "fp-primary-button fp-small-button",
                            onClick:
                              openQuestionForm
                          },

                          h(
                            Plus,
                            {
                              size: 15
                            }
                          ),

                          "Add Question"
                        )
                      ),


                      (
                        quiz.questions ||
                        []
                      ).length === 0 &&

                        h(
                          "div",
                          {
                            className:
                              "fp-editor-empty"
                          },
                          "No questions added yet."
                        ),


                      (
                        quiz.questions ||
                        []
                      ).map(
                        function (
                          question,
                          index
                        ) {
                          return h(
                            "div",
                            {
                              className:
                                "fp-question-item",
                              key:
                                question.id
                            },

                            h(
                              "div",
                              {
                                className:
                                  "fp-question-number"
                              },
                              index + 1
                            ),

                            h(
                              "div",
                              {
                                className:
                                  "fp-question-content"
                              },

                              h(
                                "strong",
                                null,
                                question.question_text
                              ),

                              h(
                                "span",
                                null,
                                `${question.options?.length || 0} options · ${question.points || 1} point${Number(question.points || 1) === 1 ? "" : "s"}`
                              )
                            ),

                            h(
                              "button",
                              {
                                className:
                                  "fp-icon-button fp-danger",

                                onClick:
                                  function () {
                                    removeQuestion(
                                      question
                                    );
                                  }
                              },

                              h(
                                Trash2,
                                {
                                  size: 16
                                }
                              )
                            )
                          );
                        }
                      )
                    )
                )
              )
          ),


        /* =================================================
           PARTICIPANTS
        ================================================= */

        activeTab ===
          "participants" &&

          h(
            "section",
            {
              className:
                "fp-tab"
            },

            h(
              "div",
              {
                className:
                  "fp-section-heading"
              },

              h(
                "div",
                null,

                h(
                  "span",
                  {
                    className:
                      "fp-panel-kicker"
                  },
                  "LEARNING MONITORING"
                ),

                h(
                  "h2",
                  null,
                  "Participant Progress"
                ),

                h(
                  "p",
                  null,
                  "Follow learning activity across the lessons you manage."
                )
              )
            ),


            participants.length ===
              0 &&

              h(
                "div",
                {
                  className:
                    "fp-empty-state"
                },

                h(
                  "div",
                  {
                    className:
                      "fp-empty-icon"
                  },

                  h(
                    Users,
                    {
                      size: 28
                    }
                  )
                ),

                h(
                  "h3",
                  null,
                  "No learning activity yet"
                ),

                h(
                  "p",
                  null,
                  "Participant progress will appear here as parents begin working through your lessons."
                )
              ),


            participants.length >
              0 &&

              h(
                "div",
                {
                  className:
                    "fp-table-wrap"
                },

                h(
                  "table",
                  {
                    className:
                      "fp-table"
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
                      function (
                        item
                      ) {
                        const percentage =
                          Math.min(
                            100,
                            Math.max(
                              0,
                              Number(
                                item.progress_percent ||
                                0
                              )
                            )
                          );

                        return h(
                          "tr",
                          {
                            key:
                              item.id
                          },

                          h(
                            "td",
                            null,

                            h(
                              "div",
                              {
                                className:
                                  "fp-participant"
                              },

                              h(
                                "div",
                                {
                                  className:
                                    "fp-participant-avatar"
                                },

                                (
                                  item.profiles?.full_name ||
                                  "P"
                                )
                                  .charAt(0)
                                  .toUpperCase()
                              ),

                              h(
                                "span",
                                null,
                                item.profiles?.full_name ||
                                "Participant"
                              )
                            )
                          ),

                          h(
                            "td",
                            null,
                            item.lessons?.title ||
                            "—"
                          ),

                          h(
                            "td",
                            null,

                            h(
                              "div",
                              {
                                className:
                                  "fp-progress-cell"
                              },

                              h(
                                "div",
                                {
                                  className:
                                    "fp-progress-track"
                                },

                                h(
                                  "div",
                                  {
                                    className:
                                      "fp-progress-fill",
                                    style: {
                                      width:
                                        `${percentage}%`
                                    }
                                  }
                                )
                              ),

                              h(
                                "strong",
                                null,
                                `${percentage}%`
                              )
                            )
                          ),

                          h(
                            "td",
                            null,
                            formatDate(
                              item.updated_at
                            )
                          )
                        );
                      }
                    )
                  )
                )
              )
          )
      )
    ),


    /* =====================================================
       CREATE / EDIT LESSON
    ===================================================== */

    showLessonForm &&

      h(
        Modal,
        {
          title:
            selectedLesson
              ? "Edit Lesson"
              : "Create Lesson",

          subtitle:
            selectedLesson
              ? "Update the lesson structure, audience and discovery metadata."
              : "Define the learning experience before adding its materials.",

          wide: true,

          onClose:
            function () {
              setShowLessonForm(
                false
              );
            }
        },

        h(
          "form",
          {
            className:
              "fp-lesson-form",

            onSubmit:
              saveLesson
          },


          /* ===============================================
             SECTION 01
          =============================================== */

          h(
            FormSection,
            {
              number: "01",
              icon: h(
                FileText,
                {
                  size: 18
                }
              ),

              title:
                "Basic Information",

              description:
                "Give parents a clear understanding of what this lesson is about."
            },

            h(
              "div",
              {
                className:
                  "fp-form-grid fp-form-grid-two"
              },

              h(
                Field,
                {
                  label:
                    "Lesson Title",
                  required: true,
                  help:
                    "Use a clear, parent-friendly title."
                },

                h(
                  "input",
                  {
                    value:
                      lessonForm.title,

                    onChange:
                      function (event) {
                        updateLessonField(
                          "title",
                          event.target.value
                        );
                      },

                    placeholder:
                      "e.g. Understanding Your Child's Emotions",

                    required: true
                  }
                )
              ),


              h(
                Field,
                {
                  label:
                    "Category",
                  required: true
                },

                h(
                  "select",
                  {
                    value:
                      lessonForm.category,

                    onChange:
                      function (event) {
                        updateLessonField(
                          "category",
                          event.target.value
                        );
                      },

                    required: true
                  },

                  CATEGORIES.map(
                    function (
                      item
                    ) {
                      return h(
                        "option",
                        {
                          value:
                            item.value,
                          key:
                            item.value
                        },
                        item.label
                      );
                    }
                  )
                )
              )
            ),


            h(
              Field,
              {
                label:
                  "Lesson Description",
                help:
                  "A short explanation shown to parents before they start."
              },

              h(
                "textarea",
                {
                  value:
                    lessonForm.description,

                  onChange:
                    function (event) {
                      updateLessonField(
                        "description",
                        event.target.value
                      );
                    },

                  rows: 5,

                  placeholder:
                    "Briefly describe what parents will learn, understand or practise..."
                }
              )
            )
          ),


          /* ===============================================
             SECTION 02
          =============================================== */

          h(
            FormSection,
            {
              number: "02",
              icon: h(
                Filter,
                {
                  size: 18
                }
              ),

              title:
                "Content Classification",

              description:
                "These fields will power future parent search, filtering and recommendations."
            },


            h(
              "div",
              {
                className:
                  "fp-form-grid fp-form-grid-two"
              },

              h(
                Field,
                {
                  label:
                    "Content Type",
                  required: true
                },

                h(
                  "select",
                  {
                    value:
                      lessonForm.content_type,

                    onChange:
                      function (event) {
                        updateLessonField(
                          "content_type",
                          event.target.value
                        );
                      }
                  },

                  CONTENT_TYPES.map(
                    function (
                      item
                    ) {
                      return h(
                        "option",
                        {
                          value:
                            item.value,
                          key:
                            item.value
                        },
                        item.label
                      );
                    }
                  )
                )
              ),


              h(
                Field,
                {
                  label:
                    "Target Audience",
                  required: true
                },

                h(
                  "select",
                  {
                    value:
                      lessonForm.target_audience,

                    onChange:
                      function (event) {
                        updateLessonField(
                          "target_audience",
                          event.target.value
                        );
                      }
                  },

                  TARGET_AUDIENCES.map(
                    function (
                      item
                    ) {
                      return h(
                        "option",
                        {
                          value:
                            item.value,
                          key:
                            item.value
                        },
                        item.label
                      );
                    }
                  )
                )
              ),


              h(
                Field,
                {
                  label:
                    "Child Age Group",
                  required: true
                },

                h(
                  "select",
                  {
                    value:
                      lessonForm.child_age_group,

                    onChange:
                      function (event) {
                        updateLessonField(
                          "child_age_group",
                          event.target.value
                        );
                      }
                  },

                  AGE_GROUPS.map(
                    function (
                      item
                    ) {
                      return h(
                        "option",
                        {
                          value:
                            item.value,
                          key:
                            item.value
                        },
                        item.label
                      );
                    }
                  )
                )
              ),


              h(
                Field,
                {
                  label:
                    "Content Language",
                  required: true
                },

                h(
                  "select",
                  {
                    value:
                      lessonForm.language,

                    onChange:
                      function (event) {
                        updateLessonField(
                          "language",
                          event.target.value
                        );
                      }
                  },

                  LANGUAGES.map(
                    function (
                      item
                    ) {
                      return h(
                        "option",
                        {
                          value:
                            item.value,
                          key:
                            item.value
                        },
                        item.label
                      );
                    }
                  )
                )
              )
            )
          ),


          /* ===============================================
             SECTION 03
          =============================================== */

          h(
            FormSection,
            {
              number: "03",
              icon: h(
                Target,
                {
                  size: 18
                }
              ),

              title:
                "Learning Design",

              description:
                "Describe the learning outcome and level so the platform can organise content intelligently."
            },


            h(
              "div",
              {
                className:
                  "fp-form-grid fp-form-grid-three"
              },

              h(
                Field,
                {
                  label:
                    "Difficulty Level"
                },

                h(
                  "select",
                  {
                    value:
                      lessonForm.difficulty_level,

                    onChange:
                      function (event) {
                        updateLessonField(
                          "difficulty_level",
                          event.target.value
                        );
                      }
                  },

                  DIFFICULTIES.map(
                    function (
                      item
                    ) {
                      return h(
                        "option",
                        {
                          value:
                            item.value,
                          key:
                            item.value
                        },
                        item.label
                      );
                    }
                  )
                )
              ),


              h(
                Field,
                {
                  label:
                    "Estimated Learning Time",
                  help:
                    "Approximate time in minutes."
                },

                h(
                  "div",
                  {
                    className:
                      "fp-input-with-suffix"
                  },

                  h(
                    "input",
                    {
                      type:
                        "number",

                      min:
                        1,

                      max:
                        240,

                      value:
                        lessonForm.estimated_minutes,

                      onChange:
                        function (event) {
                          updateLessonField(
                            "estimated_minutes",
                            event.target.value
                          );
                        }
                    }
                  ),

                  h(
                    "span",
                    null,
                    "min"
                  )
                )
              ),


              h(
                Field,
                {
                  label:
                    "Publishing Status"
                },

                h(
                  "select",
                  {
                    value:
                      lessonForm.status,

                    onChange:
                      function (event) {
                        updateLessonField(
                          "status",
                          event.target.value
                        );
                      }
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
                  ),

                  h(
                    "option",
                    {
                      value:
                        "published"
                    },
                    "Published"
                  )
                )
              )
            ),


            h(
              Field,
              {
                label:
                  "Learning Objectives",
                help:
                  "State what the parent should know, understand or be able to do after completing the lesson."
              },

              h(
                "textarea",
                {
                  value:
                    lessonForm.learning_objectives,

                  onChange:
                    function (event) {
                      updateLessonField(
                        "learning_objectives",
                        event.target.value
                      );
                    },

                  rows: 5,

                  placeholder:
                    "Example: Parents will identify common emotional triggers and practise two positive responses..."
                }
              )
            )
          ),


          /* ===============================================
             SECTION 04
          =============================================== */

          h(
            FormSection,
            {
              number: "04",
              icon: h(
                Accessibility,
                {
                  size: 18
                }
              ),

              title:
                "Discovery & Accessibility",

              description:
                "Make the lesson easier to discover and suitable for different parent needs."
            },


            h(
              Field,
              {
                label:
                  "Search Tags",
                help:
                  "Separate tags with commas. Example: emotions, tantrums, communication"
              },

              h(
                "div",
                {
                  className:
                    "fp-input-with-icon"
                },

                h(
                  Tag,
                  {
                    size: 17
                  }
                ),

                h(
                  "input",
                  {
                    value:
                      lessonForm.tags,

                    onChange:
                      function (event) {
                        updateLessonField(
                          "tags",
                          event.target.value
                        );
                      },

                    placeholder:
                      "emotions, discipline, communication"
                  }
                )
              )
            ),


            h(
              "div",
              {
                className:
                  "fp-option-group"
              },

              h(
                "div",
                {
                  className:
                    "fp-option-group-heading"
                },

                h(
                  "div",
                  null,

                  h(
                    "strong",
                    null,
                    "Accessibility Features"
                  ),

                  h(
                    "span",
                    null,
                    "Select everything that applies."
                  )
                )
              ),


              h(
                "div",
                {
                  className:
                    "fp-checkbox-grid"
                },

                ACCESSIBILITY_OPTIONS.map(
                  function (
                    item
                  ) {
                    const selected =
                      lessonForm.accessibility_features
                        .split(",")
                        .map(
                          function (value) {
                            return value.trim();
                          }
                        )
                        .includes(
                          item.value
                        );

                    return h(
                      "label",
                      {
                        className:
                          "fp-checkbox-card" +
                          (
                            selected
                              ? " selected"
                              : ""
                          ),

                        key:
                          item.value
                      },

                      h(
                        "input",
                        {
                          type:
                            "checkbox",

                          checked:
                            selected,

                          onChange:
                            function () {
                              toggleLessonArrayValue(
                                "accessibility_features",
                                item.value
                              );
                            }
                        }
                      ),

                      h(
                        "span",
                        null,
                        item.label
                      )
                    );
                  }
                )
              )
            ),


            h(
              "div",
              {
                className:
                  "fp-option-group"
              },

              h(
                "div",
                {
                  className:
                    "fp-option-group-heading"
                },

                h(
                  "div",
                  null,

                  h(
                    "strong",
                    null,
                    "Delivery Channels"
                  ),

                  h(
                    "span",
                    null,
                    "Where should this lesson eventually be available?"
                  )
                )
              ),


              h(
                "div",
                {
                  className:
                    "fp-checkbox-grid"
                },

                DELIVERY_OPTIONS.map(
                  function (
                    item
                  ) {
                    const selected =
                      lessonForm.delivery_channels
                        .split(",")
                        .map(
                          function (value) {
                            return value.trim();
                          }
                        )
                        .includes(
                          item.value
                        );

                    return h(
                      "label",
                      {
                        className:
                          "fp-checkbox-card" +
                          (
                            selected
                              ? " selected"
                              : ""
                          ),

                        key:
                          item.value
                      },

                      h(
                        "input",
                        {
                          type:
                            "checkbox",

                          checked:
                            selected,

                          onChange:
                            function () {
                              toggleLessonArrayValue(
                                "delivery_channels",
                                item.value
                              );
                            }
                        }
                      ),

                      h(
                        "span",
                        null,
                        item.label
                      )
                    );
                  }
                )
              )
            )
          ),


          /* ===============================================
             SECTION 05
          =============================================== */

          h(
            FormSection,
            {
              number: "05",
              icon: h(
                Eye,
                {
                  size: 18
                }
              ),

              title:
                "Presentation",

              description:
                "Add visual information that can be used when the lesson appears in the parent learning library."
            },


            h(
              Field,
              {
                label:
                  "Thumbnail Image URL",
                help:
                  "Optional. This image will represent the lesson in cards and discovery screens."
              },

              h(
                "input",
                {
                  type:
                    "url",

                  value:
                    lessonForm.thumbnail_url,

                  onChange:
                    function (event) {
                      updateLessonField(
                        "thumbnail_url",
                        event.target.value
                      );
                    },

                  placeholder:
                    "https://..."
                }
              )
            ),


            lessonForm.thumbnail_url &&

              h(
                "div",
                {
                  className:
                    "fp-thumbnail-preview"
                },

                h(
                  "img",
                  {
                    src:
                      lessonForm.thumbnail_url,

                    alt:
                      "Lesson thumbnail preview"
                  }
                )
              ),


            h(
              "label",
              {
                className:
                  "fp-feature-toggle"
              },

              h(
                "input",
                {
                  type:
                    "checkbox",

                  checked:
                    lessonForm.is_featured,

                  onChange:
                    function (event) {
                      updateLessonField(
                        "is_featured",
                        event.target.checked
                      );
                    }
                }
              ),

              h(
                "span",
                {
                  className:
                    "fp-feature-toggle-content"
                },

                h(
                  "strong",
                  null,
                  "Feature this lesson"
                ),

                h(
                  "small",
                  null,
                  "Featured lessons can receive priority placement in the parent learning experience."
                )
              )
            )
          ),


          /* ===============================================
             ACTIONS
          =============================================== */

          h(
            "div",
            {
              className:
                "fp-lesson-form-actions"
            },

            h(
              "button",
              {
                type:
                  "button",

                className:
                  "fp-secondary-button",

                onClick:
                  function () {
                    setShowLessonForm(
                      false
                    );
                  }
              },

              h(
                X,
                {
                  size: 16
                }
              ),

              "Cancel"
            ),


            h(
              "button",
              {
                type:
                  "submit",

                className:
                  "fp-primary-button",

                disabled:
                  busy
              },

              h(
                Save,
                {
                  size: 16
                }
              ),

              busy
                ? "Saving..."
                : selectedLesson
                  ? "Update Lesson"
                  : "Create Lesson"
            )
          )
        )
      ),


    /* =====================================================
       MATERIAL MODAL
    ===================================================== */

    showMaterialForm &&

      h(
        Modal,
        {
          title:
            editingMaterial
              ? "Edit Learning Material"
              : "Add Learning Material",

          subtitle:
            "Add the actual learning resource parents will consume.",

          wide: true,

          onClose:
            function () {
              setShowMaterialForm(
                false
              );
            }
        },

        h(
          "form",
          {
            className:
              "fp-modal-form",

            onSubmit:
              saveMaterial
          },

          h(
            "div",
            {
              className:
                "fp-form-grid fp-form-grid-two"
            },

            h(
              Field,
              {
                label:
                  "Material Title",
                required: true
              },

              h(
                "input",
                {
                  value:
                    materialForm.title,

                  onChange:
                    function (event) {
                      setMaterialForm({
                        ...materialForm,
                        title:
                          event.target.value
                      });
                    },

                  placeholder:
                    "e.g. Recognising Emotional Triggers",

                  required: true
                }
              )
            ),


            h(
              Field,
              {
                label:
                  "Material Type"
              },

              h(
                "select",
                {
                  value:
                    materialForm.material_type,

                  onChange:
                    function (event) {
                      setMaterialForm({
                        ...materialForm,
                        material_type:
                          event.target.value
                      });
                    }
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
              Field,
              {
                label:
                  "Language"
              },

              h(
                "select",
                {
                  value:
                    materialForm.language,

                  onChange:
                    function (event) {
                      setMaterialForm({
                        ...materialForm,
                        language:
                          event.target.value
                      });
                    }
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
                ),

                h(
                  "option",
                  {
                    value:
                      "bilingual"
                  },
                  "English + Français"
                )
              )
            ),


            h(
              Field,
              {
                label:
                  "Display Order"
              },

              h(
                "input",
                {
                  type:
                    "number",

                  min:
                    0,

                  value:
                    materialForm.display_order,

                  onChange:
                    function (event) {
                      setMaterialForm({
                        ...materialForm,
                        display_order:
                          event.target.value
                      });
                    }
                }
              )
            )
          ),


          h(
            Field,
            {
              label:
                "Description"
            },

            h(
              "textarea",
              {
                value:
                  materialForm.description,

                onChange:
                  function (event) {
                    setMaterialForm({
                      ...materialForm,
                      description:
                        event.target.value
                    });
                  },

                rows:
                  4
              }
            )
          ),


          materialForm.material_type ===
            "article" &&

            h(
              Field,
              {
                label:
                  "Article Content"
              },

              h(
                "textarea",
                {
                  value:
                    materialForm.article_content,

                  onChange:
                    function (event) {
                      setMaterialForm({
                        ...materialForm,
                        article_content:
                          event.target.value
                      });
                    },

                  rows:
                    10,

                  placeholder:
                    "Write the lesson article content here..."
                }
              )
            ),


          (
            materialForm.material_type ===
              "video" ||
            materialForm.material_type ===
              "audio"
          ) &&

            h(
              Field,
              {
                label:
                  "External Media URL",

                help:
                  "Paste the URL of the hosted media."
              },

              h(
                "input",
                {
                  type:
                    "url",

                  value:
                    materialForm.external_url,

                  onChange:
                    function (event) {
                      setMaterialForm({
                        ...materialForm,
                        external_url:
                          event.target.value
                      });
                    },

                  placeholder:
                    "https://..."
                }
              )
            ),


          h(
            Field,
            {
              label:
                "File URL",

              help:
                "Use this when the material is stored in Supabase Storage."
            },

            h(
              "input",
              {
                type:
                  "url",

                value:
                  materialForm.file_url,

                onChange:
                  function (event) {
                    setMaterialForm({
                      ...materialForm,
                      file_url:
                        event.target.value
                    });
                  },

                placeholder:
                  "https://..."
              }
            )
          ),


          h(
            Field,
            {
              label:
                "Thumbnail URL"
            },

            h(
              "input",
              {
                type:
                  "url",

                value:
                  materialForm.thumbnail_url,

                onChange:
                  function (event) {
                    setMaterialForm({
                      ...materialForm,
                      thumbnail_url:
                        event.target.value
                    });
                  },

                placeholder:
                  "https://..."
              }
            )
          ),


          h(
            "div",
            {
              className:
                "fp-form-grid fp-form-grid-two"
            },

            h(
              Field,
              {
                label:
                  "Duration (seconds)"
              },

              h(
                "input",
                {
                  type:
                    "number",

                  min:
                    0,

                  value:
                    materialForm.duration_seconds,

                  onChange:
                    function (event) {
                      setMaterialForm({
                        ...materialForm,
                        duration_seconds:
                          event.target.value
                      });
                    }
                }
              )
            ),


            h(
              "label",
              {
                className:
                  "fp-feature-toggle fp-inline-toggle"
              },

              h(
                "input",
                {
                  type:
                    "checkbox",

                  checked:
                    materialForm.is_published,

                  onChange:
                    function (event) {
                      setMaterialForm({
                        ...materialForm,
                        is_published:
                          event.target.checked
                      });
                    }
                }
              ),

              h(
                "span",
                {
                  className:
                    "fp-feature-toggle-content"
                },

                h(
                  "strong",
                  null,
                  "Publish material"
                ),

                h(
                  "small",
                  null,
                  "Make this resource available to parents."
                )
              )
            )
          ),


          h(
            "div",
            {
              className:
                "fp-modal-actions"
            },

            h(
              "button",
              {
                type:
                  "button",

                className:
                  "fp-secondary-button",

                onClick:
                  function () {
                    setShowMaterialForm(
                      false
                    );
                  }
              },

              "Cancel"
            ),

            h(
              "button",
              {
                type:
                  "submit",

                className:
                  "fp-primary-button",

                disabled:
                  busy
              },

              h(
                Save,
                {
                  size: 16
                }
              ),

              busy
                ? "Saving..."
                : editingMaterial
                  ? "Update Material"
                  : "Add Material"
            )
          )
        )
      ),


    /* =====================================================
       QUIZ MODAL
    ===================================================== */

    showQuizForm &&

      h(
        Modal,
        {
          title:
            quiz
              ? "Edit Quiz"
              : "Create Quiz",

          subtitle:
            "Set the assessment details for this lesson.",

          onClose:
            function () {
              setShowQuizForm(
                false
              );
            }
        },

        h(
          "form",
          {
            className:
              "fp-modal-form",

            onSubmit:
              saveQuiz
          },

          h(
            Field,
            {
              label:
                "Quiz Title",
              required: true
            },

            h(
              "input",
              {
                value:
                  quizForm.title,

                onChange:
                  function (event) {
                    setQuizForm({
                      ...quizForm,
                      title:
                        event.target.value
                    });
                  },

                placeholder:
                  "e.g. Understanding Your Child's Emotions",

                required: true
              }
            )
          ),


          h(
            Field,
            {
              label:
                "Description"
            },

            h(
              "textarea",
              {
                value:
                  quizForm.description,

                onChange:
                  function (event) {
                    setQuizForm({
                      ...quizForm,
                      description:
                        event.target.value
                    });
                  },

                rows:
                  4
              }
            )
          ),


          h(
            "div",
            {
              className:
                "fp-form-grid fp-form-grid-two"
            },

            h(
              Field,
              {
                label:
                  "Passing Score (%)"
              },

              h(
                "input",
                {
                  type:
                    "number",

                  min:
                    0,

                  max:
                    100,

                  value:
                    quizForm.passing_score,

                  onChange:
                    function (event) {
                      setQuizForm({
                        ...quizForm,
                        passing_score:
                          event.target.value
                      });
                    }
                }
              )
            ),


            h(
              "label",
              {
                className:
                  "fp-feature-toggle fp-inline-toggle"
              },

              h(
                "input",
                {
                  type:
                    "checkbox",

                  checked:
                    quizForm.is_published,

                  onChange:
                    function (event) {
                      setQuizForm({
                        ...quizForm,
                        is_published:
                          event.target.checked
                      });
                    }
                }
              ),

              h(
                "span",
                {
                  className:
                    "fp-feature-toggle-content"
                },

                h(
                  "strong",
                  null,
                  "Publish quiz"
                ),

                h(
                  "small",
                  null,
                  "Allow parents to take this assessment."
                )
              )
            )
          ),


          h(
            "div",
            {
              className:
                "fp-modal-actions"
            },

            h(
              "button",
              {
                type:
                  "button",

                className:
                  "fp-secondary-button",

                onClick:
                  function () {
                    setShowQuizForm(
                      false
                    );
                  }
              },

              "Cancel"
            ),

            h(
              "button",
              {
                type:
                  "submit",

                className:
                  "fp-primary-button",

                disabled:
                  busy
              },

              h(
                Save,
                {
                  size: 16
                }
              ),

              busy
                ? "Saving..."
                : quiz
                  ? "Update Quiz"
                  : "Create Quiz"
            )
          )
        )
      ),


    /* =====================================================
       QUESTION MODAL
    ===================================================== */

    showQuestionForm &&

      h(
        Modal,
        {
          title:
            "Add Quiz Question",

          subtitle:
            "Create a multiple-choice question and define the correct answer.",

          wide: true,

          onClose:
            function () {
              setShowQuestionForm(
                false
              );
            }
        },

        h(
          "form",
          {
            className:
              "fp-modal-form",

            onSubmit:
              addQuizQuestion
          },

          h(
            Field,
            {
              label:
                "Question",
              required: true
            },

            h(
              "textarea",
              {
                value:
                  questionForm.question_text,

                onChange:
                  function (event) {
                    setQuestionForm({
                      ...questionForm,
                      question_text:
                        event.target.value
                    });
                  },

                rows:
                  4,

                placeholder:
                  "Write the question...",

                required:
                  true
              }
            )
          ),


          h(
            "div",
            {
              className:
                "fp-form-grid fp-form-grid-two"
            },

            h(
              Field,
              {
                label:
                  "Points"
              },

              h(
                "input",
                {
                  type:
                    "number",

                  min:
                    1,

                  value:
                    questionForm.points,

                  onChange:
                    function (event) {
                      setQuestionForm({
                        ...questionForm,
                        points:
                          event.target.value
                      });
                    }
                }
              )
            ),


            h(
              Field,
              {
                label:
                  "Correct Answer"
              },

              h(
                "select",
                {
                  value:
                    questionForm.correct,

                  onChange:
                    function (event) {
                      setQuestionForm({
                        ...questionForm,
                        correct:
                          Number(
                            event.target.value
                          )
                      });
                    }
                },

                questionForm.options.map(
                  function (
                    option,
                    index
                  ) {
                    return h(
                      "option",
                      {
                        value:
                          index,

                        key:
                          index
                      },

                      `Option ${index + 1}`
                    );
                  }
                )
              )
            )
          ),


          h(
            "div",
            {
              className:
                "fp-question-builder"
            },

            h(
              "div",
              {
                className:
                  "fp-question-builder-heading"
              },

              h(
                "div",
                null,

                h(
                  "strong",
                  null,
                  "Answer Options"
                ),

                h(
                  "span",
                  null,
                  "Provide at least two options."
                )
              )
            ),


            questionForm.options.map(
              function (
                option,
                index
              ) {
                return h(
                  "div",
                  {
                    className:
                      "fp-question-option",
                    key:
                      index
                  },

                  h(
                    "span",
                    {
                      className:
                        "fp-question-option-number"
                    },
                    index + 1
                  ),

                  h(
                    "input",
                    {
                      value:
                        option,

                      onChange:
                        function (event) {
                          const next =
                            [
                              ...questionForm.options
                            ];

                          next[index] =
                            event.target.value;

                          setQuestionForm({
                            ...questionForm,
                            options:
                              next
                          });
                        },

                      placeholder:
                        `Option ${index + 1}`,

                      required:
                        index < 2
                    }
                  )
                );
              }
            )
          ),


          h(
            Field,
            {
              label:
                "Explanation",

              help:
                "Explain why the correct answer is correct. This can be shown after the question."
            },

            h(
              "textarea",
              {
                value:
                  questionForm.explanation,

                onChange:
                  function (event) {
                    setQuestionForm({
                      ...questionForm,
                      explanation:
                        event.target.value
                    });
                  },

                rows:
                  4,

                placeholder:
                  "Explain why the correct answer is correct..."
              }
            )
          ),


          h(
            "div",
            {
              className:
                "fp-modal-actions"
            },

            h(
              "button",
              {
                type:
                  "button",

                className:
                  "fp-secondary-button",

                onClick:
                  function () {
                    setShowQuestionForm(
                      false
                    );
                  }
              },

              "Cancel"
            ),

            h(
              "button",
              {
                type:
                  "submit",

                className:
                  "fp-primary-button",

                disabled:
                  busy
              },

              h(
                Plus,
                {
                  size: 16
                }
              ),

              busy
                ? "Adding..."
                : "Add Question"
            )
          )
        )
      )
  );
}


export default FacilitatorDashboard;