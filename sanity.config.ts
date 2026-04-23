import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import schemas from '@/sanity/schemas'

export default defineConfig({
    projectId: "2uny1lna",
    dataset: "production",
    title: "3D Prints App",
    apiVersion: "2026-04-23",
    basePath: "/admin",
    plugins: [
        deskTool(),
    ],
    schema: {
        types: schemas,
    },
})