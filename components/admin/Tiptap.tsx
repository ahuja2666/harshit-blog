"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { FaBold, FaItalic, FaStrikethrough, FaCode, FaListUl, FaListOl, FaQuoteRight, FaImage, FaLink } from "react-icons/fa";

const MenuBar = ({ editor }: { editor: any }) => {
    if (!editor) {
        return null;
    }

    const addImage = () => {
        const url = window.prompt("URL");

        if (url) {
            editor.chain().focus().setImage({ src: url }).run();
        }
    };

    const setLink = () => {
        const previousUrl = editor.getAttributes("link").href;
        const url = window.prompt("URL", previousUrl);

        if (url === null) {
            return;
        }

        if (url === "") {
            editor.chain().focus().extendMarkRange("link").unsetLink().run();
            return;
        }

        editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    };

    return (
        <div className="flex flex-wrap gap-2 p-2 bg-[#21252b] border-b border-gray-700 rounded-t-md">
            <button
                onClick={() => editor.chain().focus().toggleBold().run()}
                disabled={!editor.can().chain().focus().toggleBold().run()}
                className={`p-2 rounded hover:bg-[#282c33] ${editor.isActive("bold") ? "bg-[#282c33] text-[#C778DD]" : "text-gray-400"}`}
            >
                <FaBold />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleItalic().run()}
                disabled={!editor.can().chain().focus().toggleItalic().run()}
                className={`p-2 rounded hover:bg-[#282c33] ${editor.isActive("italic") ? "bg-[#282c33] text-[#C778DD]" : "text-gray-400"}`}
            >
                <FaItalic />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleStrike().run()}
                disabled={!editor.can().chain().focus().toggleStrike().run()}
                className={`p-2 rounded hover:bg-[#282c33] ${editor.isActive("strike") ? "bg-[#282c33] text-[#C778DD]" : "text-gray-400"}`}
            >
                <FaStrikethrough />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleCode().run()}
                disabled={!editor.can().chain().focus().toggleCode().run()}
                className={`p-2 rounded hover:bg-[#282c33] ${editor.isActive("code") ? "bg-[#282c33] text-[#C778DD]" : "text-gray-400"}`}
            >
                <FaCode />
            </button>
            <div className="w-px h-6 bg-gray-700 mx-1 self-center" />
            <button
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                className={`p-2 rounded hover:bg-[#282c33] ${editor.isActive("bulletList") ? "bg-[#282c33] text-[#C778DD]" : "text-gray-400"}`}
            >
                <FaListUl />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                className={`p-2 rounded hover:bg-[#282c33] ${editor.isActive("orderedList") ? "bg-[#282c33] text-[#C778DD]" : "text-gray-400"}`}
            >
                <FaListOl />
            </button>
            <button
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                className={`p-2 rounded hover:bg-[#282c33] ${editor.isActive("blockquote") ? "bg-[#282c33] text-[#C778DD]" : "text-gray-400"}`}
            >
                <FaQuoteRight />
            </button>
            <div className="w-px h-6 bg-gray-700 mx-1 self-center" />
            <button onClick={setLink} className={`p-2 rounded hover:bg-[#282c33] ${editor.isActive("link") ? "bg-[#282c33] text-[#C778DD]" : "text-gray-400"}`}>
                <FaLink />
            </button>
            <button onClick={addImage} className="p-2 rounded hover:bg-[#282c33] text-gray-400">
                <FaImage />
            </button>
        </div>
    );
};

export default function Tiptap({ content, onChange }: { content: string; onChange: (html: string) => void }) {
    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit,
            Image,
            Link.configure({
                openOnClick: false,
            }),
        ],
        content,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: "prose prose-invert max-w-none p-4 focus:outline-none min-h-[300px]",
            },
        },
    });

    return (
        <div className="border border-gray-700 rounded-md overflow-hidden">
            <MenuBar editor={editor} />
            <EditorContent editor={editor} />
        </div>
    );
}
