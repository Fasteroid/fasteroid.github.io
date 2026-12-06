import { TreeNode } from "./treelib";
import routes from "./json/pagetree.json"
import { base } from "./migration";

TreeNode.setWebBase(base)
export const pagetree = TreeNode.fromJSON(routes)