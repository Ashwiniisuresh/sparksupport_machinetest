interface CourseReview {
  id: number;
  rating: number;
  review_title: string;
  review_body: string;
  created_date: string;
  user: string;
}

export interface Course {
  uid: string;
  course_name: string;
  course_thumbnail: string | null;
  course_author: string;
  course_description: string;
  course_duration: number;
  average_rating: number;
  lecture_count: number;
  is_bookmarked: boolean;
  course_language: string;
  course_reviews: CourseReview[];
  course_category: {
    id: number;
    category_name: string;
    category_description: string;
  };
  course_created_date: string;
  course_updated_date: string;
  is_published: boolean;
  is_public: boolean;
}