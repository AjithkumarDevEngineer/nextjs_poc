
import React from "react";

import {
    CellTemplate,
    Compatible,
    getCellProperty,
    Uncertain,
    UncertainCompatible,
} from "@silevis/reactgrid";
import { ExpandBodyCell, ExpandHeaderCell } from "../interface/reactGridInterface";



export const ExpandBodyTemplate: CellTemplate<ExpandBodyCell> = {
    getCompatibleCell(
        cell: Uncertain<ExpandBodyCell>
    ): Compatible<ExpandBodyCell> {

        const text = getCellProperty(cell, "text", "string");

        return {
            ...cell,
            text,
            value: Number.NaN,
        };
    },

    update(
        cell: Compatible<ExpandBodyCell>,
        cellToMerge: UncertainCompatible<ExpandBodyCell>
    ): Compatible<ExpandBodyCell> {

        return this.getCompatibleCell({
            ...cell,
            ...cellToMerge,
        });
    },
    render(
        cell: Compatible<ExpandBodyCell>,
        _isInEditMode: boolean,
        _onCellChanged: (
            cell: Compatible<ExpandBodyCell>,
            commit: boolean
        ) => void
    ): React.ReactNode {

        if (!cell.onToggle) {
            return cell.text;
        }

        return (
            <button
                type="button"
                aria-expanded={cell.expanded}
                onPointerDown={event => {
                    event.stopPropagation();
                }}
                onClick={event => {
                    event.stopPropagation();
                    cell.onToggle?.();
                }}
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    gap: "8px",
                    width: "100%",
                    height: "100%",
                    padding: "0 10px",
                    border: "none",
                    background: "transparent",
                    color: "#ffffff",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "pointer",
                    textAlign: "left",
                }}
            >
                <span>{cell.text}</span>
                 <span style={{ fontWeight: 900 }}>
                    {cell.expanded ? "❯" : "❮"}
                </span>

            </button>
        );
    }
}


export const ExpandHeaderTemplate: CellTemplate<ExpandHeaderCell> = {

    getCompatibleCell(
        cell: Uncertain<ExpandHeaderCell>
    ): Compatible<ExpandHeaderCell> {

        const text = getCellProperty(cell, "text", "string");

        return {
            ...cell,
            text,
            value: Number.NaN,
        };
    },

    update(
        cell: Compatible<ExpandHeaderCell>,
        cellToMerge: UncertainCompatible<ExpandHeaderCell>
    ): Compatible<ExpandHeaderCell> {

        return ExpandHeaderTemplate.getCompatibleCell({
            ...cell,
            ...cellToMerge,
        });
    },

    render(
        cell: Compatible<ExpandHeaderCell>,
        _isInEditMode: boolean,
        _onCellChanged: (
            cell: Compatible<ExpandHeaderCell>,
            commit: boolean
        ) => void
    ): React.ReactNode {

        if (!cell.onToggle) {
            return cell.text;
        }

        return (
            <button
                type="button"
                onPointerDown={event => event.stopPropagation()}
                onClick={event => {
                    event.stopPropagation();
                    cell.onToggle?.();
                }}
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    width: "100%",
                    height: "100%",
                    padding: "0 10px",
                    border: "none",
                    background: "transparent",
                    color: "#000",
                    fontSize: "13px",
                    fontWeight: 700,
                    font: "bold",
                    cursor: "pointer",
                    textAlign: "left",
                }}
            >
                <span>{cell.text}</span>
                <span style={{ fontWeight: 900 }}>
                    {cell.expanded ? "❯" : "❮"}
                </span>
            </button>
        );
    },
};