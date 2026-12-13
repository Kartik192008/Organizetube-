import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Plus, Trash2 } from 'lucide-react';
import ErrorNotice from '@/components/ErrorNotice';
import ProgressBar from '@/components/ProgressBar';
import { importYoutubeLink } from '@/lib/importYoutube';
import {
  completeLesson,
  deleteCourse,
  deleteLesson,
  reopenLesson,
} from '@/lib/library';
import { pluralize } from '@/lib/format';
import { lessonPercent, lessonStatusText } from '@/lib/lessonProgress';
import type { CourseProgress } from '@/lib/stats';
import type { CourseRow, LessonRow } from '@/types/library';

type CourseDetailViewProps = {
  course: CourseRow;
  lessons: LessonRow[];
  progress: CourseProgress;
  onBack: () => void;
  onWatch: (lessonId: string) => void;
  onChanged: () => Promise<void>;
  onDeleted: () => Promise<void>;
  onAddLesson: (data: { youtubeId: string; title: string }) => Promise<void>;
  onDeleteLesson?: (lessonId: string) => Promise<void>;
  onResyncPlaylist?: () => Promise<{ added: number }>;
};

export default function CourseDetailView({
  course,
  lessons,
  progress,
  onBack,
  onWatch,
  onChanged,
  onDeleted,
  onAddLesson,
  onDeleteLesson,
  onResyncPlaylist,
}: CourseDetailViewProps) {
  const [busyLessonId, setBusyLessonId] = useState<string | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [addingLesson, setAddingLesson] = useState(false);
  const [addUrl, setAddUrl] = useState('');
  const [deletingLessonId, setDeletingLessonId] = useState<string | null>(null);
  const [resyncing, setResyncing] = useState(false);

  const nextUpId = lessons.find((lesson) => !lesson.completed)?.id ?? null;
  const isPlaylist = course.source_kind === 'playlist';

  const handleToggle = async (lesson: LessonRow) => {
    setBusyLessonId(lesson.id);
    setError(null);
    try {
      if (lesson.completed) await reopenLesson(lesson);
      else await completeLesson(lesson);
      await onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setBusyLessonId(null);
    }
  };

  const handleDeleteCourse = async () => {
    setDeleting(true);
    setError(null);
    try {
      await deleteCourse(course.id);
      await onDeleted();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setDeleting(false);
      setConfirmingDelete(false);
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    if (!onDeleteLesson) return;
    setDeletingLessonId(lessonId);
    setDeleting(true);
    setError(null);
    try {
      await onDeleteLesson(lessonId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete lesson');
    } finally {
      setDeleting(false);
      setDeletingLessonId(null);
    }
  };

  const handleAddLesson = async () => {
    if (!addUrl.trim()) {
      setError('Paste a YouTube link.');
      return;
    }
    setAddingLesson(true);
    setError(null);
    try {
      const lesson = await importYoutubeLink(addUrl);
      const item = lesson.lessons[0];
      await onAddLesson({ youtubeId: item.youtubeId, title: item.title });
      setAddUrl('');
      await onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add video.');
    } finally {
      setAddingLesson(false);
    }
  };

  const handleResyncPlaylist = async () => {
    if (!onResyncPlaylist) return;
    setResyncing(true);
    setError(null);
    try {
      const { added } = await onResyncPlaylist();
      await onChanged();
      setError(`Synced ${added} new video${added === 1 ? '' : 's'}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sync failed.');
    } finally {
      setResyncing(false);
    }
  };

  return (
    <div className="animate-fade-up">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-900"
      >
        <ArrowLeft className="h-4 w-4" />
        All courses
      </button>

      <section className="grid gap-8 border-b-2 border-primary-900 pb-8 lg:grid-cols-[360px_1fr] lg:gap-12">
        <div className="aspect-video w-full overflow-hidden border-2 border-primary-900 bg-primary-100">
          {course.thumbnail_url && (
            <img src={course.thumbnail_url} alt="" className="h-full w-full object-cover" />
          )}
        </div>

        <div className="flex flex-col gap-5">
          <span className="w-fit bg-primary-900 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-surface">
            {isPlaylist ? 'Playlist' : 'Video'}
          </span>
          <h1 className="text-4xl text-primary-900 sm:text-5xl">{course.title}</h1>

          <p className="flex items-baseline gap-3">
            <span className="font-display text-6xl leading-none text-primary-900">
              {progress.completed}
              <span className="text-primary-400">/{progress.total}</span>
            </span>
            <span className="text-sm font-semibold text-primary-600">
              {pluralize(progress.completed, 'video')} completed
            </span>
          </p>

          <ProgressBar percent={progress.percent} size="lg" />

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={course.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center gap-2 border-2 border-primary-900 px-4 text-sm font-semibold text-primary-900 transition-colors hover:bg-primary-900 hover:text-surface"
            >
              Open on YouTube
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {confirmingDelete ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-error-700">Delete this course?</span>
                <button
                  type="button"
                  onClick={handleDeleteCourse}
                  disabled={deleting}
                  className="h-11 bg-error-500 px-4 text-sm font-semibold text-white transition-colors hover:bg-error-700 disabled:opacity-60"
                >
                  {deleting ? 'Deleting...' : 'Yes, delete'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(false)}
                  disabled={deleting}
                  className="h-11 px-4 text-sm font-semibold text-primary-600 transition-colors hover:text-primary-900"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingDelete(true)}
                className="flex h-11 items-center gap-2 px-4 text-sm font-semibold text-primary-500 transition-colors hover:text-error-700"
              >
                <Trash2 className="h-4 w-4" />
                Delete course
              </button>
            )}
          </div>

          {error && <ErrorNotice message={error} />}
        </div>
      </section>

      <section className="pt-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-3xl text-primary-900">Lessons</h2>
            <p className="text-sm text-primary-500">Select a video to watch it here</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {isPlaylist && onResyncPlaylist && (
              <button
                type="button"
                onClick={handleResyncPlaylist}
                disabled={resyncing}
                className="h-10 items-center gap-2 px-3 py-1 border border-primary-200 rounded-md text-sm font-medium text-primary-600 transition-colors hover:bg-primary-50 disabled:opacity-50"
              >
                {resyncing ? 'Syncing...' : 'Sync playlist'}
              </button>
            )}
            <button
              type="button"
              onClick={() => setAddingLesson(true)}
              disabled={addingLesson}
              className="flex h-10 items-center gap-2 px-3 py-1 border border-primary-200 rounded-md text-sm font-medium text-primary-600 transition-colors hover:bg-primary-50 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              <span>Add video</span>
            </button>
          </div>
        </div>

        {addingLesson && (
          <div className="mt-4 flex flex-col gap-3">
            <input
              type="text"
              value={addUrl}
              onChange={(e) => setAddUrl(e.target.value)}
              placeholder="Paste a YouTube video or playlist link..."
              className="h-10 w-full pl-3 pr-10 border border-primary-200 rounded-md text-sm text-primary-900 focus:border-primary-900 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddLesson}
              disabled={!addUrl.trim() || addingLesson}
              className="h-10 items-center gap-2 px-4 rounded-md bg-accent-500 text-white font-medium transition-colors hover:bg-accent-600 disabled:opacity-50"
            >
              {addingLesson ? 'Adding...' : 'Add'}
            </button>
          </div>
        )}

        <ol className="divide-y divide-primary-200 border-2 border-primary-900 max-h-[60vh] overflow-y-auto">
          {lessons.map((lesson, index) => {
            const isNext = lesson.id === nextUpId;
            const isBusy = busyLessonId === lesson.id;
            const isDeleting = deletingLessonId === lesson.id;
            return (
              <li
                key={lesson.id}
                className={`flex items-center gap-4 px-4 py-4 transition-colors hover:bg-primary-50 ${
                  isNext ? 'bg-accent-50' : 'bg-surface'
                } ${isDeleting ? 'opacity-50' : ''}`}
              >
                <span className="w-8 shrink-0 text-center font-display text-xl text-primary-400">
                  {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => onWatch(lesson.id)}
                  className="hidden aspect-video w-28 shrink-0 overflow-hidden border border-primary-200 transition-opacity hover:opacity-80 md:block"
                  aria-label={`Watch ${lesson.title}`}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${lesson.youtube_id}/mqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onWatch(lesson.id)}
                      className={`min-w-0 truncate text-left text-base hover:text-accent-600 ${
                        lesson.completed ? 'text-primary-400 line-through' : 'font-semibold text-primary-900'
                      }`}
                    >
                      {lesson.title}
                    </button>
                    {isNext && (
                      <span className="bg-accent-500 px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                        Next up
                      </span>
                    )}
                    {onDeleteLesson && (
                      <button
                        type="button"
                        onClick={() => handleDeleteLesson(lesson.id)}
                        disabled={isDeleting}
                        className="h-8 w-8 shrink-0 rounded border border-primary-200 flex items-center justify-center hover:bg-error-50 hover:text-error-700 disabled:opacity-50 text-error-500"
                        aria-label={`Remove ${lesson.title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <ProgressBar percent={lessonPercent(lesson)} />
                  <p className="text-xs font-semibold text-primary-500">{lessonStatusText(lesson)}</p>
                </div>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleToggle(lesson)}
                  aria-label={lesson.completed ? `Mark "${lesson.title}" as not finished` : `Mark "${lesson.title}" as finished`}
                  aria-pressed={lesson.completed}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center border-2 transition-colors disabled:opacity-50 ${
                    lesson.completed
                      ? 'border-accent-500 bg-accent-500 text-white hover:bg-accent-600'
                      : 'border-primary-900 text-transparent hover:bg-primary-100'
                  }`}
                >
                  <Check className="h-5 w-5" strokeWidth={3} />
                </button>

                {isDeleting && (
                  <span className="text-xs font-semibold text-error-700 bg-error-50 px-2 py-0.5 rounded">
                    Removing…
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
