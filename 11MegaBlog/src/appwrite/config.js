import conf from '../conf/conf.js';
import { Client, ID, Databases, Storage, Query, Permission, Role } from "appwrite";

const POST_SLUG_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,254}$/;
const POST_SLUG_ERROR = "Post slug must start with a letter or number and contain no more than 255 letters, numbers, or hyphens.";

const getPostPermissions = (status, userId) => [
    Permission.read(Role.user(userId)),
    ...(status === "active" ? [Permission.read(Role.any())] : []),
    Permission.update(Role.user(userId)),
    Permission.delete(Role.user(userId)),
];

export class Service{
    client = new Client();
    databases;
    bucket;
    
    constructor(){
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    async createPost({title, slug, content, featuredImage, status, userId}){
        if (!POST_SLUG_PATTERN.test(slug)) {
            throw new Error(POST_SLUG_ERROR);
        }

        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                ID.unique(),
                {
                    title,
                    slug,
                    content,
                    featuredImage,
                    status,
                    userId,
                },
                getPostPermissions(status, userId)
            )
        } catch (error) {
            console.error("Appwrite service :: createPost :: error", error);
            throw error;
        }
    }

    async updatePost(documentId, {title, slug, content, featuredImage, status}, userId){
        if (!POST_SLUG_PATTERN.test(slug)) {
            throw new Error(POST_SLUG_ERROR);
        }

        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                documentId,
                {
                    title,
                    slug,
                    content,
                    featuredImage,
                    status,

                },
                getPostPermissions(status, userId)
            )
        } catch (error) {
            console.error("Appwrite service :: updatePost :: error", error);
            throw error;
        }
    }

    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            
            )
            return true
        } catch (error) {
            console.log("Appwrite serive :: deletePost :: error", error);
            return false
        }
    }

    async getPost(identifier){
        let slugLookupError;

        try {
            const result = await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                [Query.equal("slug", identifier), Query.limit(1)]
            );

            if (result.documents.length > 0) {
                return result.documents[0];
            }
        } catch (error) {
            slugLookupError = error;
        }

        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                identifier
            );
        } catch (error) {
            if (error.code !== 404) {
                console.error("Appwrite service :: getPost :: error", error);
            } else if (slugLookupError) {
                console.error("Appwrite service :: getPost :: slug lookup error", slugLookupError);
            }
            return false;
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]){
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                queries,
                

            )
        } catch (error) {
            console.log("Appwrite serive :: getPosts :: error", error);
            return false
        }
    }

    getUserPosts(userId){
        return this.getPosts([Query.equal("userId", userId)])
    }

    // file upload service

    async uploadFile(file){
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file,
                [Permission.read(Role.any())]
            )
        } catch (error) {
            console.log("Appwrite serive :: uploadFile :: error", error);
            return false
        }
    }

    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                conf.appwriteBucketId,
                fileId
            )
            return true
        } catch (error) {
            console.log("Appwrite serive :: deleteFile :: error", error);
            return false
        }
    }

    getFilePreview(fileId){
        return this.bucket.getFileView(
            conf.appwriteBucketId,
            fileId
        )
    }
}


const service = new Service()
export default service