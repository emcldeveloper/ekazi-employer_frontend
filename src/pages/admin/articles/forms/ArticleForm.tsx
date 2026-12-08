import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import RichTextEditor from "@/components/RichTextEditor";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import { ARTICLE_IMAGE_BASE_URL } from "@/config/config";
import type { Article, ArticleFormValues } from "@/@types/articles";
import { useCreateArticle, useUpdateArticle } from "@/hooks/articles";
import { getErrorMessage } from "@/utils/axios-helpers";
import ArticleImagePreview from "../components/ArticleImagePreview";
import { hasText, toEditorHtml } from "../utils";

interface ArticleFormProps {
  article?: Article;
}

const ArticleForm = ({ article }: ArticleFormProps) => {
  const navigate = useNavigate();

  // The editor rewrites existing HTML when it loads, so a changed value alone
  // doesn't mean the user edited the content.
  const [contentTouched, setContentTouched] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<ArticleFormValues>({
    defaultValues: {
      title: article?.title ?? "",
      excerpt: article?.excerpt ?? "",
      content: toEditorHtml(article?.content ?? ""),
      status: article?.status ?? "draft",
    },
  });

  const selectedFile = useWatch({ control, name: "image" })?.[0];
  const selectedImage = selectedFile?.type.startsWith("image/")
    ? selectedFile
    : undefined;
  const currentImage = article?.featured_image
    ? `${ARTICLE_IMAGE_BASE_URL}/${article.featured_image.replace(/^[/]+/, "")}`
    : undefined;
  const previewSource = selectedImage ?? currentImage;

  const { mutate: createArticle, isPending: isCreating } = useCreateArticle();
  const { mutate: updateArticle, isPending: isUpdating } = useUpdateArticle();
  const isPending = isCreating || isUpdating;

  const onSubmit = ({ image, ...data }: ArticleFormValues) => {
    const featured_image = image?.[0];

    const callbacks = {
      onSuccess: () => {
        toast.success(
          article
            ? "Article updated successfully"
            : "Article created successfully",
        );
        navigate("/admin/articles");
      },
      onError: (error: Error) => {
        toast.error(getErrorMessage(error));
      },
    };

    if (article) {
      const { content, ...rest } = data;
      updateArticle(
        {
          id: Number(article.id),
          payload: {
            ...rest,
            ...(contentTouched && { content }),
            featured_image,
          },
        },
        callbacks,
      );
    } else {
      createArticle({ ...data, featured_image }, callbacks);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field data-invalid={!!errors.title}>
          <FieldLabel htmlFor="title">Title</FieldLabel>
          <Input
            id="title"
            placeholder="Enter article title"
            aria-invalid={!!errors.title}
            {...register("title", {
              validate: (value) => !!value.trim() || "Title is required",
              maxLength: {
                value: 255,
                message: "Title must be 255 characters or fewer",
              },
            })}
          />
          {errors.title && <FieldError>{errors.title.message}</FieldError>}
        </Field>

        <Field>
          <FieldLabel htmlFor="excerpt">Excerpt</FieldLabel>
          <Textarea
            id="excerpt"
            placeholder="Short summary of the article"
            {...register("excerpt")}
          />
          <FieldDescription>Optional.</FieldDescription>
        </Field>

        <Field data-invalid={!!errors.content}>
          <FieldLabel>Content</FieldLabel>
          <div
            onFocusCapture={() => {
              setContentTouched(true);
            }}
          >
            <Controller
              name="content"
              control={control}
              rules={{
                validate: (value) => hasText(value) || "Content is required",
              }}
              render={({ field }) => (
                <RichTextEditor value={field.value} onChange={field.onChange} />
              )}
            />
          </div>
          {errors.content && <FieldError>{errors.content.message}</FieldError>}
        </Field>

        <Field data-invalid={!!errors.image}>
          <FieldLabel htmlFor="image">Featured Image</FieldLabel>
          <Input
            id="image"
            type="file"
            accept="image/*"
            aria-invalid={!!errors.image}
            {...register("image", {
              validate: (files) =>
                !files?.[0] ||
                files[0].type.startsWith("image/") ||
                "Select an image file",
            })}
          />
          <FieldDescription>
            {currentImage
              ? "Select a file to replace the current image."
              : "Optional."}
          </FieldDescription>
          {errors.image && <FieldError>{errors.image.message}</FieldError>}

          {previewSource && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {selectedImage
                  ? `New image: ${selectedImage.name}`
                  : "Current image"}
              </p>
              <ArticleImagePreview
                key={
                  selectedImage
                    ? `${selectedImage.name}-${selectedImage.size}-${selectedImage.lastModified}`
                    : currentImage
                }
                source={previewSource}
              />
            </div>
          )}

          {selectedFile && (
            <div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isPending}
                onClick={() =>
                  setValue("image", undefined, { shouldValidate: true })
                }
              >
                Remove selected file
              </Button>
            </div>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="status">Status</FieldLabel>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </Field>

        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => navigate("/admin/articles")}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending
              ? "Saving..."
              : article
                ? "Update Article"
                : "Create Article"}
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
};

export default ArticleForm;
