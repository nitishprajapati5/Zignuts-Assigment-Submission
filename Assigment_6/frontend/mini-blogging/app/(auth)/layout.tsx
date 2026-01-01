export default function AuthLayout({children,}:Readonly<{children:React.ReactNode}>){
    return(
        <div className="flex flex-row justify-items-center justify-center">
            {children} 
        </div>
    )
}