import { supabase } from "../lib/supabase/client";

export async function getMyFacilitator(userId) {
  const { data, error } = await supabase
    .from("facilitators")
    .select(`
      *,
      communities (
        id,
        name,
        location,
        community_type
      )
    `)
    .eq("id", userId)
    .maybeSingle();

  if (error) throw error;

  return data;
}

export async function getMyLessons(userId) {
  const { data, error } = await supabase
    .from("lessons")
    .select("*")
    .eq("created_by", userId)
    .order("created_at", {
      ascending: false
    });

  if (error) throw error;

  return data || [];
}

export async function createLesson(userId, values) {
  const { data, error } = await supabase
    .from("lessons")
    .insert({
      title: values.title,
      description: values.description,
      category: values.category,
      thumbnail_url:
        values.thumbnail_url || null,
      created_by: userId,
      status:
        values.status || "draft",
      is_featured:
        Boolean(values.is_featured),
      estimated_minutes:
        Number(values.estimated_minutes) || 0
    })
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function updateLesson(
  lessonId,
  values
) {
  const { data, error } = await supabase
    .from("lessons")
    .update({
      title: values.title,
      description: values.description,
      category: values.category,
      thumbnail_url:
        values.thumbnail_url || null,
      status: values.status,
      is_featured:
        Boolean(values.is_featured),
      estimated_minutes:
        Number(values.estimated_minutes) || 0,
      updated_at: new Date().toISOString()
    })
    .eq("id", lessonId)
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function deleteLesson(lessonId) {
  const { error } = await supabase
    .from("lessons")
    .delete()
    .eq("id", lessonId);

  if (error) throw error;
}

export async function getLessonMaterials(
  lessonId
) {
  const { data, error } = await supabase
    .from("lesson_materials")
    .select("*")
    .eq("lesson_id", lessonId)
    .order("display_order", {
      ascending: true
    });

  if (error) throw error;

  return data || [];
}

export async function addMaterial(
  lessonId,
  values
) {
  const { data, error } = await supabase
    .from("lesson_materials")
    .insert({
      lesson_id: lessonId,
      title: values.title,
      description:
        values.description || null,
      material_type: values.material_type,
      language:
        values.language || "en",
      file_url:
        values.file_url || null,
      external_url:
        values.external_url || null,
      article_content:
        values.article_content || null,
      thumbnail_url:
        values.thumbnail_url || null,
      display_order:
        Number(values.display_order) || 0,
      duration_seconds:
        Number(values.duration_seconds) || 0,
      is_published:
        Boolean(values.is_published)
    })
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function updateMaterial(
  materialId,
  values
) {
  const { data, error } = await supabase
    .from("lesson_materials")
    .update({
      title: values.title,
      description:
        values.description || null,
      material_type:
        values.material_type,
      language:
        values.language || "en",
      file_url:
        values.file_url || null,
      external_url:
        values.external_url || null,
      article_content:
        values.article_content || null,
      thumbnail_url:
        values.thumbnail_url || null,
      display_order:
        Number(values.display_order) || 0,
      duration_seconds:
        Number(values.duration_seconds) || 0,
      is_published:
        Boolean(values.is_published),
      updated_at:
        new Date().toISOString()
    })
    .eq("id", materialId)
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function deleteMaterial(
  materialId
) {
  const { error } = await supabase
    .from("lesson_materials")
    .delete()
    .eq("id", materialId);

  if (error) throw error;
}

export async function getQuiz(lessonId) {
  const { data: quiz, error } =
    await supabase
      .from("quizzes")
      .select("*")
      .eq("lesson_id", lessonId)
      .maybeSingle();

  if (error) throw error;

  if (!quiz) {
    return null;
  }

  const { data: questions, error: questionError } =
    await supabase
      .from("quiz_questions")
      .select("*")
      .eq("quiz_id", quiz.id)
      .order("display_order", {
        ascending: true
      });

  if (questionError) throw questionError;

  const questionIds =
    (questions || []).map(
      (question) => question.id
    );

  let options = [];

  if (questionIds.length > 0) {
    const {
      data,
      error: optionError
    } = await supabase
      .from("quiz_options")
      .select("*")
      .in("question_id", questionIds)
      .order("display_order", {
        ascending: true
      });

    if (optionError) throw optionError;

    options = data || [];
  }

  return {
    ...quiz,
    questions: (questions || []).map(
      (question) => ({
        ...question,
        options: options.filter(
          (option) =>
            option.question_id ===
            question.id
        )
      })
    )
  };
}

export async function createQuiz(
  lessonId,
  values
) {
  const { data, error } = await supabase
    .from("quizzes")
    .insert({
      lesson_id: lessonId,
      title:
        values.title || "Lesson Quiz",
      description:
        values.description || null,
      passing_score:
        Number(values.passing_score) || 60,
      is_published:
        Boolean(values.is_published)
    })
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function updateQuiz(
  quizId,
  values
) {
  const { data, error } = await supabase
    .from("quizzes")
    .update({
      title:
        values.title || "Lesson Quiz",
      description:
        values.description || null,
      passing_score:
        Number(values.passing_score) || 60,
      is_published:
        Boolean(values.is_published),
      updated_at:
        new Date().toISOString()
    })
    .eq("id", quizId)
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function createQuestion(
  quizId,
  values
) {
  const { data, error } = await supabase
    .from("quiz_questions")
    .insert({
      quiz_id: quizId,
      question_text:
        values.question_text,
      explanation:
        values.explanation || null,
      points:
        Number(values.points) || 1,
      display_order:
        Number(values.display_order) || 0
    })
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function createOption(
  questionId,
  values
) {
  const { data, error } = await supabase
    .from("quiz_options")
    .insert({
      question_id: questionId,
      option_text: values.option_text,
      is_correct:
        Boolean(values.is_correct),
      display_order:
        Number(values.display_order) || 0
    })
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function deleteQuestion(
  questionId
) {
  const { error } = await supabase
    .from("quiz_questions")
    .delete()
    .eq("id", questionId);

  if (error) throw error;
}

export async function getParticipantProgress(
  lessonIds
) {
  if (!lessonIds.length) {
    return [];
  }

  const { data, error } = await supabase
    .from("lesson_progress")
    .select(`
      *,
      profiles (
        id,
        full_name,
        phone_number
      ),
      lessons (
        id,
        title
      )
    `)
    .in("lesson_id", lessonIds)
    .order("updated_at", {
      ascending: false
    });

  if (error) throw error;

  return data || [];
}