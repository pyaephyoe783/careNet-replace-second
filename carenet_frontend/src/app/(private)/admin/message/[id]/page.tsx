'use client'

import { useParams } from "next/navigation";

export default function MessageDetails() {
    const params = useParams();
    const id = params?.id
    return (
        <>
            <div>Message : {id}</div>
        </>
    )
}