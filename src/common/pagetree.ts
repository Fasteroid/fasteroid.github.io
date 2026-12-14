import { TreeNode } from "./treelib";
import routes from "./json/pagetree.json"

export const pagetree = TreeNode.fromJSON(routes)