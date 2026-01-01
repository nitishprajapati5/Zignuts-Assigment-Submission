"use client"

import {createContext,useContext,useState} from "react"
import { useRouter } from "next/navigation"

interface SlugContextType{
    id:string | null,
    slug:string | null,
    navigate:(slug:string,id:string) => void
}

const SlugContext = createContext<SlugContextType | undefined>(undefined);

export function SlugProvider({children}:{children:React.ReactNode}){
    const router = useRouter()
    const [id,setId] = useState<string | null>(null)
    const [slug,setSlug] = useState<string | null>(null)

    const navigate = (slug:string,id:string) => {
        setId(id);
        setSlug(slug)

        router.push(`/dashboard/${slug}`)
    };

    return (
        <SlugContext.Provider value={{id,slug,navigate}}>
            {children}
        </SlugContext.Provider>
    )
}

export function useSlug(){
    const ctx = useContext(SlugContext);
    if(!ctx) throw new Error("UseSlug must be used inside SlugProvider");
    return ctx;
}