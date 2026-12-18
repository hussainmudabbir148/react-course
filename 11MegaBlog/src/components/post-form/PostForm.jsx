import React, { useCallback } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "..";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PostForm({ post }) {
    const { register, handleSubmit, watch, setValue, control, getValues, formState: { isSubmitting } } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.slug || post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);
    const [error, setError] = React.useState("");
    const [imagePreview, setImagePreview] = React.useState("");
    const selectedImage = watch("image")?.[0];

    const submit = async (data) => {
        setError("");
        try {
            const slug = slugTransform(data.slug);
            if (!slug) {
                throw new Error("Please enter a title or a valid post slug.");
            }

            if (!userData?.$id) {
                throw new Error("Please log in again before submitting a post.");
            }

            if (post) {
                const file = data.image?.[0] ? await appwriteService.uploadFile(data.image[0]) : null;

                if (file) {
                    await appwriteService.deleteFile(post.featuredImage);
                }

                const dbPost = await appwriteService.updatePost(post.$id, {
                    ...data,
                    slug,
                    featuredImage: file ? file.$id : undefined,
                }, userData.$id);

                if (dbPost) {
                    navigate(`/post/${dbPost.slug || dbPost.$id}`);
                } else {
                    throw new Error("Could not update the post.");
                }
            } else {
                if (!data.image?.[0]) {
                    throw new Error("Please select a featured image.");
                }

                const file = await appwriteService.uploadFile(data.image[0]);

                if (file) {
                    const dbPost = await appwriteService.createPost({
                        ...data,
                        slug,
                        featuredImage: file.$id,
                        userId: userData.$id,
                    });

                    if (dbPost) {
                        navigate(`/post/${dbPost.slug || dbPost.$id}`);
                    } else {
                        throw new Error("Could not create the post.");
                    }
                } else {
                    throw new Error("Could not upload the featured image.");
                }
            }
        } catch (submitError) {
            setError(submitError.message);
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d]+/g, "-")
                .replace(/^-+|-+$/g, "")
                .slice(0, 255)
                .replace(/-+$/g, "");

        return "";
    }, []);

    React.useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    React.useEffect(() => {
        if (!selectedImage) {
            setImagePreview("");
            return undefined;
        }

        const previewUrl = URL.createObjectURL(selectedImage);
        setImagePreview(previewUrl);

        return () => URL.revokeObjectURL(previewUrl);
    }, [selectedImage]);

    return (
        <form onSubmit={handleSubmit(submit)} className="premium-form flex flex-wrap rounded-2xl p-4 sm:p-6">
            <div className="w-full lg:w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    maxLength={255}
                    {...register("slug", { required: true, maxLength: 255 })}
                    onInput={(event) => {
                        setValue("slug", slugTransform(event.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-full lg:w-1/3 px-2 mt-6 lg:mt-0">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {(imagePreview || post?.featuredImage) && (
                    <div className="w-full mb-4">
                        <img
                            src={imagePreview || appwriteService.getFilePreview(post.featuredImage)}
                            alt={post?.title || "Selected featured image"}
                            className="max-h-64 w-full rounded-lg object-contain"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                {error && <p className="text-red-600 mb-4">{error}</p>}
                <Button
                    type="submit"
                    bgColor={post ? "bg-green-500" : undefined}
                    className="w-full disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (post ? "Updating..." : "Submitting...") : (post ? "Update" : "Submit")}
                </Button>
            </div>
        </form>
    );
}