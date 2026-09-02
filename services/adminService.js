import { supabase } from "../lib/supabase/client";

export async function getAdminStats() {
  const [
    profiles,
    facilitators,
    lessons,
    publishedLessons,
    communities,
    announcements,
    highlights,
    testimonials,
    progress
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select("id", {
        count: "exact",
        head: true
      })
      .eq("role", "parent"),

    supabase
      .from("facilitators")
      .select("id", {
        count: "exact",
        head: true
      }),

    supabase
      .from("lessons")
      .select("id", {
        count: "exact",
        head: true
      }),

    supabase
      .from("lessons")
      .select("id", {
        count: "exact",
        head: true
      })
      .eq("status", "published"),

    supabase
      .from("communities")
      .select("id", {
        count: "exact",
        head: true
      })
      .eq("is_active", true),

    supabase
      .from("announcements")
      .select("id", {
        count: "exact",
        head: true
      })
      .eq("is_published", true),

    supabase
      .from("highlights")
      .select("id", {
        count: "exact",
        head: true
      })
      .eq("is_active", true),

    supabase
      .from("testimonials")
      .select("id", {
        count: "exact",
        head: true
      })
      .eq("is_published", true),

    supabase
      .from("lesson_progress")
      .select("id", {
        count: "exact",
        head: true
      })
  ]);

  return {
    parents: profiles.count || 0,
    facilitators: facilitators.count || 0,
    lessons: lessons.count || 0,
    publishedLessons:
      publishedLessons.count || 0,
    communities:
      communities.count || 0,
    announcements:
      announcements.count || 0,
    highlights:
      highlights.count || 0,
    testimonials:
      testimonials.count || 0,
    learningActivities:
      progress.count || 0
  };
}

export async function getFacilitators() {
  const { data, error } = await supabase
    .from("facilitators")
    .select(`
      *,
      profiles (
        id,
        full_name,
        phone_number,
        role,
        status,
        preferred_language
      ),
      communities (
        id,
        name,
        location,
        community_type
      )
    `)
    .order("created_at", {
      ascending: false
    });

  if (error) throw error;

  return data || [];
}

export async function getCommunities() {
  const { data, error } = await supabase
    .from("communities")
    .select("*")
    .order("name");

  if (error) throw error;

  return data || [];
}

export async function createCommunity(values) {
  const { data, error } = await supabase
    .from("communities")
    .insert({
      name: values.name,
      location:
        values.location || null,
      community_type:
        values.community_type,
      description:
        values.description || null,
      is_active:
        values.is_active !== false
    })
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function updateCommunity(
  communityId,
  values
) {
  const { data, error } = await supabase
    .from("communities")
    .update({
      name: values.name,
      location:
        values.location || null,
      community_type:
        values.community_type,
      description:
        values.description || null,
      is_active:
        Boolean(values.is_active)
    })
    .eq("id", communityId)
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function deleteCommunity(
  communityId
) {
  const { error } = await supabase
    .from("communities")
    .delete()
    .eq("id", communityId);

  if (error) throw error;
}

export async function createFacilitator(values) {
  const { data, error } =
    await supabase.functions.invoke(
      "staff-admin",
      {
        body: {
          action: "create_facilitator",
          full_name: values.full_name,
          email: values.email,
          phone_number:
            values.phone_number,
          password: values.password,
          community_id:
            values.community_id,
          bio: values.bio || ""
        }
      }
    );

  if (error) throw error;

  if (!data?.success) {
    throw new Error(
      data?.error ||
      "Unable to create facilitator."
    );
  }

  return data;
}

export async function updateFacilitator(
  facilitatorId,
  values
) {
  const { error: profileError } =
    await supabase
      .from("profiles")
      .update({
        full_name: values.full_name,
        phone_number:
          values.phone_number,
        status: values.status,
        preferred_language:
          values.preferred_language
      })
      .eq("id", facilitatorId);

  if (profileError) throw profileError;

  const { data, error } = await supabase
    .from("facilitators")
    .update({
      community_id:
        values.community_id || null,
      bio: values.bio || null,
      phone_number:
        values.phone_number,
      is_verified:
        Boolean(values.is_verified),
      updated_at:
        new Date().toISOString()
    })
    .eq("id", facilitatorId)
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function deleteFacilitator(
  facilitatorId
) {
  const { data, error } =
    await supabase.functions.invoke(
      "staff-admin",
      {
        body: {
          action: "delete_facilitator",
          facilitator_id:
            facilitatorId
        }
      }
    );

  if (error) throw error;

  if (!data?.success) {
    throw new Error(
      data?.error ||
      "Unable to delete facilitator."
    );
  }

  return data;
}

export async function resetFacilitatorPassword(
  facilitatorId
) {
  const { data, error } =
    await supabase.functions.invoke(
      "staff-admin",
      {
        body: {
          action:
            "reset_facilitator_password",
          facilitator_id:
            facilitatorId
        }
      }
    );

  if (error) throw error;

  if (!data?.success) {
    throw new Error(
      data?.error ||
      "Unable to reset password."
    );
  }

  return data;
}

export async function getAllLessons() {
  const { data, error } = await supabase
    .from("lessons")
    .select(`
      *,
      facilitators (
        profiles (
          full_name
        )
      )
    `)
    .order("created_at", {
      ascending: false
    });

  if (error) throw error;

  return data || [];
}

export async function updateLessonStatus(
  lessonId,
  status
) {
  const { data, error } = await supabase
    .from("lessons")
    .update({
      status,
      updated_at:
        new Date().toISOString()
    })
    .eq("id", lessonId)
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function deleteAdminLesson(
  lessonId
) {
  const { error } = await supabase
    .from("lessons")
    .delete()
    .eq("id", lessonId);

  if (error) throw error;
}

export async function getAnnouncements() {
  const { data, error } = await supabase
    .from("announcements")
    .select("*")
    .order("created_at", {
      ascending: false
    });

  if (error) throw error;

  return data || [];
}

export async function createAnnouncement(
  values,
  userId
) {
  const { data, error } = await supabase
    .from("announcements")
    .insert({
      title: values.title,
      content: values.content,
      image_url:
        values.image_url || null,
      is_published:
        Boolean(values.is_published),
      published_at:
        values.is_published
          ? new Date().toISOString()
          : null,
      created_by: userId
    })
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function updateAnnouncement(
  id,
  values
) {
  const { data, error } = await supabase
    .from("announcements")
    .update({
      title: values.title,
      content: values.content,
      image_url:
        values.image_url || null,
      is_published:
        Boolean(values.is_published),
      published_at:
        values.is_published
          ? new Date().toISOString()
          : null
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function deleteAnnouncement(id) {
  const { error } = await supabase
    .from("announcements")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

export async function getHighlights() {
  const { data, error } = await supabase
    .from("highlights")
    .select("*")
    .order("display_order");

  if (error) throw error;

  return data || [];
}

export async function createHighlight(
  values,
  userId
) {
  const { data, error } = await supabase
    .from("highlights")
    .insert({
      title: values.title,
      subtitle:
        values.subtitle || null,
      description:
        values.description || null,
      image_url:
        values.image_url || null,
      button_text:
        values.button_text || null,
      button_url:
        values.button_url || null,
      display_order:
        Number(values.display_order) || 0,
      is_active:
        values.is_active !== false,
      created_by: userId
    })
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function updateHighlight(
  id,
  values
) {
  const { data, error } = await supabase
    .from("highlights")
    .update({
      title: values.title,
      subtitle:
        values.subtitle || null,
      description:
        values.description || null,
      image_url:
        values.image_url || null,
      button_text:
        values.button_text || null,
      button_url:
        values.button_url || null,
      display_order:
        Number(values.display_order) || 0,
      is_active:
        Boolean(values.is_active)
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function deleteHighlight(id) {
  const { error } = await supabase
    .from("highlights")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

export async function getTestimonials() {
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .order("display_order");

  if (error) throw error;

  return data || [];
}

export async function createTestimonial(
  values,
  userId
) {
  const { data, error } = await supabase
    .from("testimonials")
    .insert({
      name: values.name,
      role: values.role || null,
      quote: values.quote,
      photo_url:
        values.photo_url || null,
      display_order:
        Number(values.display_order) || 0,
      is_published:
        values.is_published !== false,
      created_by: userId
    })
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function updateTestimonial(
  id,
  values
) {
  const { data, error } = await supabase
    .from("testimonials")
    .update({
      name: values.name,
      role: values.role || null,
      quote: values.quote,
      photo_url:
        values.photo_url || null,
      display_order:
        Number(values.display_order) || 0,
      is_published:
        Boolean(values.is_published)
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw error;

  return data;
}

export async function deleteTestimonial(id) {
  const { error } = await supabase
    .from("testimonials")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

export async function getSiteSettings() {
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .limit(1)
    .maybeSingle();

  if (error) throw error;

  return data;
}

export async function updateSiteSettings(
  id,
  values,
  userId
) {
  const { data, error } = await supabase
    .from("site_settings")
    .update({
      platform_name:
        values.platform_name,
      tagline:
        values.tagline,
      logo_url:
        values.logo_url || null,
      contact_phone:
        values.contact_phone || null,
      contact_email:
        values.contact_email || null,
      address:
        values.address || null,
      about_title:
        values.about_title || null,
      about_content:
        values.about_content || null,
      facebook_url:
        values.facebook_url || null,
      instagram_url:
        values.instagram_url || null,
      youtube_url:
        values.youtube_url || null,
      whatsapp_url:
        values.whatsapp_url || null,
      default_language:
        values.default_language || "en",
      registration_enabled:
        Boolean(values.registration_enabled),
      updated_by: userId,
      updated_at:
        new Date().toISOString()
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw error;

  return data;
}