import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { cn } from "../../lib/utils";

interface RevealProps {
    children: React.ReactNode;
    delay?: number;
    width?: "fit-content" | "100%";
    className?: string;
}

export const Reveal = ({ children, delay = 0.25, width = "fit-content", className }: RevealProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const mainControls = useAnimation();

    useEffect(() => {
        if (isInView) {
            mainControls.start("visible");
        }
    }, [isInView]);

    return (
        <motion.div
            ref={ref}
            variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 },
            }}
            initial="hidden"
            animate={mainControls}
            transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
            style={{ width }}
            className={cn(className)}
        >
            {children}
        </motion.div>
    );
};
