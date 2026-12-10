"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { uploadUrl } from "@/constants/admin";
import { adminApi, type AdminPost } from "@/lib/admin-api";

/** All posts (drafts too) with edit and delete. */
export default function BlogList() {
  const [posts, setPosts] = useState<AdminPost[] | null>(null);
  const [error, setError] = useState("");
  const [target, setTarget] = useState<AdminPost | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    adminApi
      .blogList()
      .then((data) => setPosts(data.posts))
      .catch((caught: Error) => setError(caught.message));
  }, []);

  async function confirmDelete() {
    if (!target) return;
    setDeleting(true);
    try {
      await adminApi.blogDelete(target.id);
      setPosts((current) => current?.filter((item) => item.id !== target.id) ?? null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
    }
    setDeleting(false);
    setTarget(null);
  }

  return (
    <AdminShell title="Blog posts">
      <div className="admin-bar">
        <p>{posts ? `${posts.length} post${posts.length === 1 ? "" : "s"}` : ""}</p>
        <Link className="admin-button" href="/admin/blog/new">
          + New post
        </Link>
      </div>
      {error && <p className="admin-error">{error}</p>}
      {posts && posts.length === 0 && <p className="admin-empty">No posts yet. Click “New post” to write the first one.</p>}
      {posts && posts.length > 0 && (
        <ul className="admin-rows">
          {posts.map((post) => (
            <li key={post.id} className="admin-row">
              <span className="admin-thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {post.image ? <img src={uploadUrl(post.image)} alt="" /> : null}
              </span>
              <span className="admin-row-main">
                <strong>{post.title}</strong>
                <span>
                  <em className="admin-badge">{post.lang === "ar" ? "Arabic" : "English"}</em>
                  <em className="admin-badge" data-status={post.status}>
                    {post.status === "published" ? "Published" : "Draft"}
                  </em>
                  <span className="admin-muted">/{post.lang === "ar" ? "ar/" : ""}blog/{post.slug}</span>
                </span>
              </span>
              <span className="admin-row-actions">
                <Link className="admin-button admin-button-small" href={`/admin/blog/${post.id}`}>
                  Edit
                </Link>
                <button className="admin-button admin-button-small admin-danger" type="button" onClick={() => setTarget(post)}>
                  Delete
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
      {target && (
        <ConfirmDialog
          title="Delete this post?"
          message={`Are you sure you want to delete "${target.title}"? Its photo will be deleted too. This cannot be undone.`}
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setTarget(null)}
        />
      )}
    </AdminShell>
  );
}
