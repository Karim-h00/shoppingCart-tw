import { useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProducts"
import { useEffect, useMemo, useRef } from "react";
import { MousePosition, ElementPosition } from "../utils/cursor";
import { useAppDispatch } from "../context/store/hooks"
import { addToCart } from "../context/store/slices/cartSlice"

function ProductDetails(){
    const { id } = useParams<string>();
    const {data, isLoading, error} = useProduct(Number(id));
    const dispatch = useAppDispatch();

    const element = useRef<HTMLDivElement>(null);

    useEffect(()=>{
        const handleMouseMove = (e:MouseEvent) =>{

            if (element.current){
                element.current.style.left = `0px`
                element.current.style.top = `0px`
                element.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
            }
        }

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        }
    }, [])
    
    const mousePosition = useRef(new MousePosition());
    const elementPosition = useRef(new ElementPosition());
    const animationFrameRef = useRef<number>(0);
    
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            mousePosition.current.update(e.clientX, e.clientY);
        };
        
        const moveElement = () => {
            const speed = 0.1;
            elementPosition.current.lerp(mousePosition.current, speed)
            
            if (element.current){
                element.current.style.left = `0`
                element.current.style.top = `0`
                element.current.style.transform = `translate(${elementPosition.current.x}px, ${elementPosition.current.y}px`
            }

            animationFrameRef.current = requestAnimationFrame(moveElement);
        };
        
        window.addEventListener('mousemove', handleMouseMove);
        animationFrameRef.current = requestAnimationFrame(moveElement);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [id]);

    const content = useMemo(() => {
        return(
        <>
            <h2 className="font-bold p-4 mb-1 text-2xl tracking-tight dark:text-white">
                Product Details
            </h2>
            <div className="grid grid-cols-2 gap-4 items-center justify-center">
                <div>
                    <img src={data?.image} alt={data?.title} className="w-1/2 h-1/2 object-contain" />
                </div>
                <div>
                    <h3 className="font-bold text-2xl">{data?.title}</h3>
                    <p className="text-gray-600">{data?.description}</p>
                    <p className="font-bold text-2xl">${data?.price}</p>
                    <button 
                    className="bg-blue-600 border rounded-2xl p-4 dark:text-white cursor-pointer mt-4"
                    onClick={(e)=>{
                        e.preventDefault();
                        e.stopPropagation();
                        if(data){
                            dispatch(addToCart(data));
                        }
                    }}
                    >Add to cart</button>
                </div>
            </div>
        </>
        )
    },[data])

    if(isLoading) return <div>Loading...</div>
    if(error) return <div>Error oh no!</div>

    return(
        <>
        <div 
            className="fixed pointer-events-none z-50"
            ref={element}
        >
            <div className="w-4 h-4 bg-blue-500 rounded-full opacity-75 blur-sm"></div>
        </div>
        {content}
        </>
    )
}

export default ProductDetails