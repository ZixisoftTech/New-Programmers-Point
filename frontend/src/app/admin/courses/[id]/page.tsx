'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import CourseEditor from '@/components/admin/CourseEditor';

export default function AdminEditCoursePage() {
  const params = useParams();
  const id = params?.id as string;

  return <CourseEditor courseId={id} />;
}
