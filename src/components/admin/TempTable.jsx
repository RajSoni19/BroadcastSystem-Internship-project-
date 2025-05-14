import React from "react";
import VectorIcon from '../../assets/icons/threedots.svg';
import SortIcon from '../../assets/icons/SortIcon.svg'

const TempTable = () => {
    return (
        <div className="p-4 font-family-montserrat">
            <div className="overflow-x-auto">
                <table className="min-w-full border border-white text-sm text-left">
                    <thead className="bg-gray-100 text-gray-700 uppercase">
                        <tr>
                            <th className="checkbox py-[11px] px-[15px]"  ><input type="checkbox" /></th>
                            <th className="border border-white px-4 py-2 ">Template Name<img src={SortIcon} alt="Sort Icon" /></th>
                            <th className="border border-white px-4 py-2">Approved Template text <img src={SortIcon} alt="Sort Icon" /></th>
                            <th className="border border-white px-4 py-2">Template Type<img src={SortIcon} alt="Sort Icon" /></th>
                            <th className="Border border-white "></th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="hover:bg-gray-50">
                            <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
                            <td className="border border-white px-4 py-2">Wellness Promotion </td>
                            <td className="border border-white px-4 py-2">Hello, draft message draft </td>
                            <td className="border border-white px-4 py-2">Text</td>
                            <td><div className=" "><img src={VectorIcon} alt="Vector icon" /></div></td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                            <td className="py-[11px] px-[15px]"> <input type="checkbox" /> </td>
                            <td className="border border-white px-4 py-2">Param Institute</td>
                            <td className="border border-white px-4 py-2">Hello, draft message draft</td>
                            <td className="border border-white px-4 py-2">Text</td>
                            <td><img src={VectorIcon} alt="Vector icon" /></td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                            <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
                            <td className="border border-white px-4 py-2">Param Greetings</td>
                            <td className="border border-white px-4 py-2">Hello, draft message draft</td>
                            <td className="border border-white px-4 py-2">Video</td>
                            <td><img src={VectorIcon} alt="Vector icon" /></td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                            <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
                            <td className="border border-white px-4 py-2">Param Institute</td>
                            <td className="border border-white px-4 py-2">Hello, draft message draft</td>
                            <td className="border border-white px-4 py-2">Text</td>
                            <td><img src={VectorIcon} alt="Vector icon" /></td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                            <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
                            <td className="border border-white px-4 py-2">Healthcare Promotion</td>
                            <td className="border border-white px-4 py-2">Hello, draft message draft</td>
                            <td className="border border-white px-4 py-2">Image</td>
                            <td><img src={VectorIcon} alt="Vector icon" /></td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                            <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
                            <td className="border border-white px-4 py-2">Institute Promotion</td>
                            <td className="border border-white px-4 py-2">Hello, draft message draft</td>
                            <td className="border border-white px-4 py-2">Image</td>
                            <td><img src={VectorIcon} alt="Vector icon" /></td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                            <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
                            <td className="border border-white px-4 py-2">Param Institute Greetings</td>
                            <td className="border border-white px-4 py-2">Hello, draft message draft</td>
                            <td className="border border-white px-4 py-2">Text</td>
                            <td><img src={VectorIcon} alt="Vector icon" /></td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                            <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
                            <td className="border border-white px-4 py-2">Param Adult Day Care Greetings</td>
                            <td className="border border-white px-4 py-2">Hello, draft message draft</td>
                            <td className="border border-white px-4 py-2">Image</td>
                            <td><img src={VectorIcon} alt="Vector icon" /></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TempTable;
