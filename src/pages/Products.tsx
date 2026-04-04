import { useEffect, useRef } from "react";
import { useProducts } from "../hooks/useProducts"
import { NavLink } from "react-router-dom"
import { useAppDispatch } from "../context/store/hooks"
import { addToCart } from "../context/store/slices/cartSlice"

function Products(){
    const {data, isLoading, error} = useProducts();
    const dispatch = useAppDispatch();

    const leftEyeRef = useRef<HTMLDivElement>(null);
    const rightEyeRef = useRef<HTMLDivElement>(null);
    const eyeContainerRef = useRef<HTMLDivElement>(null);
    const leftPupil = useRef<HTMLDivElement>(null);
    const rightPupil = useRef<HTMLDivElement>(null);


    function angle(cx: number, cy: number, ex: number, ey: number){
        let dy: number = ey - cy;
        let dx: number = ex - cx;

        let rad: number = Math.atan2(dy, dx);
        // let deg: number = (rad * 180) / Math.PI

        return rad
    }

    useEffect(()=>{

        const handleMouseMove = (e: MouseEvent) =>{
            if (!eyeContainerRef.current || !leftPupil.current || !rightPupil.current) return;

            let mouseX = e.clientX;
            let mouseY = e.clientY;

            const rekt = eyeContainerRef.current.getBoundingClientRect();
            let anchorX = rekt.left + (rekt.width / 2);
            let anchorY = rekt.top + (rekt.height / 2);

            let angleRad = angle(anchorX, anchorY, mouseX, mouseY)

            const distance = Math.min(12, Math.sqrt(Math.pow(mouseX - anchorX, 2) + Math.pow(mouseY - anchorY, 2)) / 15);
            
            const pupilX = Math.cos(angleRad) * distance;
            const pupilY = Math.sin(angleRad) * distance;

            if (leftPupil.current){
                leftPupil.current.style.transform = `translate(calc(-50% + ${pupilX}px), calc(-50% + ${pupilY}px))`;
            }
            if (rightPupil.current){
                rightPupil.current.style.transform = `translate(calc(-50% + ${pupilX}px), calc(-50% + ${pupilY}px))`;
            }
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () =>{
            window.removeEventListener('mousemove', handleMouseMove)
        }
    },[])

    if(isLoading) return <div>Loading...</div>
    if(error) return <div>Error oh no!</div>

    return(
        <div className="m-7 mt-10 shadow-2xl ">
            <div className="flex justify-center items-center mb-6 the-thing" id="the-thing">
                <div ref={eyeContainerRef} className=" relative w-32 h-32 rounded-full bg-red-600 flex items-center justify-center gap-4">
                    <div 
                    ref={leftEyeRef}
                    className="relative w-10 h-10 bg-white rounded-full mt-1">
                        <div 
                        ref={leftPupil}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-black rounded-full"></div>
                    </div>
                    <div 
                    ref={rightEyeRef}
                    className="relative w-10 h-10 bg-white rounded-full mt-1">
                        <div 
                        ref={rightPupil}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-black rounded-full"></div>
                    </div>
                </div>
            </div>
        <h2 className="font-bold p-4 mb-1 text-base tracking-tight dark:text-white">
            Proudcts
        </h2>
        <section className="grid gap-6 grid-cols-1 sm:grid-cols-3 lg:grid-cols-4">
        {data?.map(p => (
            <NavLink key={p.id} to={`/products/${p.id}`} className="h-full flex flex-col border rounded-3xl p-4 ring shadow-2xl">
                <img src={p.image} alt={p.title} className="h-40 object-contain mx-auto mb-3 hover:scale-105 transition-all duration-300" />
                <h3 className="font-semibold mb-1 dark:text-white">{p.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2 mb-2">{p.description}</p>
                <div className="font-bold dark:text-white">${p.price}</div>
                <div className="flex justify-center text-center mt-auto pt-3">
                    <button className="bg-blue-600 border rounded-2xl p-4 dark:text-white cursor-pointer"
                    onClick={(e)=>{
                        e.preventDefault();
                        e.stopPropagation();
                        dispatch(addToCart(p));
                    }}
                    >Add to cart</button>
                </div>
            </NavLink>
        ))}
        </section>
        </div>
    )
}

export default Products