import { useState, useEffect } from 'react'
import './css/Formcategoria.css'

import client from '../supabase'

const Categoryform = () => {

    const [idCategoria, setIdCategoria] = useState('')
    const [nomCategoria, setNomCategoria] = useState('')
    const [categList, setCategList] = useState([])

    useEffect(() => {
        fetchCateg()
    }, [])


    const fetchCateg = async () => {
        const { data, error } = await supabase
            .from('categoria')
            .select("*")

        if (error) {
            console.log("Error: ", error)
        } else {
            setCategList(data)
        }
    }


    const addCategoria = async () => {
        const newCategoria = {
            idcategoria: idCategoria,
            nombrecategoria: nomCategoria
        }

        const { data, error } = await client
            .from('categoria')
            .insert([newCategoria])
            .select()
            .single()

        console.log(error)

        if (error) {
            console.log('error al cargar los Datos', error)
        } else {
            setNomCategoria([data, ...categList])
        }

        setNomCategoria('')
    }

    const toggleDone = async (idcategoria, nombrecategoria) => {
        const { error } = await client
            .from('categoria')
            .update({ nombrecategoria })
            .eq('idcategoria', idcategoria)

        if (error) {
            console.log(error)
        } else {
            setNomCategoria(categList.map(c =>
                c.idcategoria === idcategoria ? { ...c, nombrecategoria } : c
            ))
        }

    }

    const deletecategoria = async (idcategoria) => {
        const { error } = await client
            .from('categoria')
            .delete()
            .eq('idcategoria', idcategoria)

        if (error) {
            console.log(error)
        } else {
            setVideoList(categList.filter(c => c.idcategoria !== idcategoria))
        }

    }
    return (
        <>
            <div className='Form'>
                <h3>Codigo Categoria</h3>
                <input className='CajaText'
                    type="text"
                    placeholder="Codigo Categoria"
                    value={idCategoria}
                    onChange={(e) => setIdCategoria(e.target.value)}
                />
                <h3>Nombre Categoria</h3>
                <input className='CajaText'
                    type="text"
                    placeholder="Ingrese el Nombre Categoria"
                    value={nomCategoria}
                    onChange={(e) => setNomCategoria(e.target.value)}
                />
                <button onClick={addCategoria} className='Btn'>  Agregar  </button>

            </div>

            <div className='Form'>
                <table className="TablaCat">
                    <tr>
                        <td className='Encabezado'>Id</td>
                        <td className='Encabezado'>Categoria</td>
                        <td className='Encabezado'>Fecha</td>
                    </tr>
                </table>

                <ul className='Categ-list'>
                    {categList.map(Categ => (
                        <li key={Categ.idcategoria}>
                            <th> {Categ.idcategoria} </th>
                            <th> {Categ.nombrecategoria} </th>
                            <th> {Categ.fecha} </th>
                            <button onClick={() => toggleDone(Categ.idcategoria)}> Editar </button>
                            <button onClick={() => deletecategoria(Categ.idcategoria)}> Eliminar </button>
                        </li>
                    ))
                    }

                </ul>
            </div>
        </>
    )
};

export default Categoryform;
