import{a as Bt}from"./chunk-ZR2YVAO3.js";import{a as zt,b as Dt,c as Ft,d as Rt}from"./chunk-4JH73F3P.js";import{a as mt}from"./chunk-O4ZFPRST.js";import{a as St}from"./chunk-CQUW5M3Q.js";import{a as Ot,b as At}from"./chunk-RBKSCLLY.js";import{b as Tt}from"./chunk-6KBX6VF2.js";import{a as Pt}from"./chunk-6ZD22KDD.js";import{a as Lt,b as j}from"./chunk-RADTBI3J.js";import"./chunk-B6QMCZFA.js";import"./chunk-Q3JLTG7D.js";import{a as Et,b as It}from"./chunk-WZGIYQHF.js";import"./chunk-QI4H6OVJ.js";import{A as ut,C,K as bt,L as xt,M as ft,O as vt,P as kt,Q as yt,S as wt,T as Ct,U as Mt,e as dt,f as ht,j as pt,o as _t,p as gt}from"./chunk-OWZCDA44.js";import{c as rt,g as ct,h as st,r as lt}from"./chunk-SRMU26S2.js";import{$a as E,Gb as z,Ib as m,Jb as Q,Kb as v,Lb as H,Ma as c,Mb as it,Nb as k,Ob as y,T as Z,Tb as et,Ub as D,V as N,Va as A,Wb as o,X as _,Xb as b,Yb as l,Zb as F,a as X,ab as tt,bb as u,db as I,dc as nt,ea as Y,eb as S,gc as at,hc as ot,ja as J,kc as R,lc as B,ma as q,mb as T,nb as d,ob as h,pb as L,qb as x,ra as M,rb as f,sa as O,sb as P,tb as a,ub as n,v as W,vb as w}from"./chunk-CLLTRMAH.js";import"./chunk-7CGTOI24.js";var Ut=["*"],$t=`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--mat-list-list-item-container-color, transparent);
  border-radius: var(--mat-list-list-item-container-shape, var(--mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--selected::before, .mdc-list-item.mdc-list-item--selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--mat-list-list-item-leading-icon-color, var(--mat-sys-on-surface-variant));
  width: var(--mat-list-list-item-leading-icon-size, 24px);
  height: var(--mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: 32px;
  margin-right: 16px;
}
.mdc-list-item--with-leading-icon:hover .mdc-list-item__start {
  color: var(--mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--mat-list-list-item-leading-avatar-size, 40px);
  height: var(--mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--mat-list-list-item-trailing-supporting-text-font, var(--mat-sys-label-small-font));
  line-height: var(--mat-list-list-item-trailing-supporting-text-line-height, var(--mat-sys-label-small-line-height));
  font-size: var(--mat-list-list-item-trailing-supporting-text-size, var(--mat-sys-label-small-size));
  font-weight: var(--mat-list-list-item-trailing-supporting-text-weight, var(--mat-sys-label-small-weight));
  letter-spacing: var(--mat-list-list-item-trailing-supporting-text-tracking, var(--mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--mat-list-list-item-trailing-icon-color, var(--mat-sys-on-surface-variant));
  width: var(--mat-list-list-item-trailing-icon-size, 24px);
  height: var(--mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--with-trailing-icon:hover .mdc-list-item__end {
  color: var(--mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--mat-list-list-item-trailing-supporting-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--mat-list-list-item-selected-trailing-icon-color, var(--mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--mat-list-list-item-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-list-list-item-label-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-list-list-item-label-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-list-list-item-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-list-list-item-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-list-list-item-label-text-tracking, var(--mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--mat-list-list-item-hover-label-text-color, var(--mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--mat-list-list-item-focus-label-text-color, var(--mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--mat-list-list-item-supporting-text-color, var(--mat-sys-on-surface-variant));
  font-family: var(--mat-list-list-item-supporting-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-list-list-item-supporting-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-list-list-item-supporting-text-size, var(--mat-sys-body-medium-size));
  font-weight: var(--mat-list-list-item-supporting-text-weight, var(--mat-sys-body-medium-weight));
  letter-spacing: var(--mat-list-list-item-supporting-text-tracking, var(--mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--mat-list-list-item-disabled-leading-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--mat-list-list-item-disabled-trailing-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--mat-list-list-item-disabled-label-text-color, var(--mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--mat-list-list-item-hover-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--disabled::before {
  background-color: var(--mat-list-list-item-disabled-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-disabled-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--mat-list-list-item-focus-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--mat-list-list-item-leading-avatar-shape, var(--mat-sys-corner-full));
  background-color: var(--mat-list-list-item-leading-avatar-color, var(--mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--activated::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--mat-list-active-indicator-shape, var(--mat-sys-corner-full));
  --mat-focus-indicator-border-radius: var(--mat-list-active-indicator-shape, var(--mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--mat-list-active-indicator-color, var(--mat-sys-secondary-container));
}
`,Gt=["unscopedContent"],Kt=["text"],Xt=[[["","matListItemAvatar",""],["","matListItemIcon",""]],[["","matListItemTitle",""]],[["","matListItemLine",""]],"*",[["","matListItemMeta",""]],[["mat-divider"]]],Wt=["[matListItemAvatar],[matListItemIcon]","[matListItemTitle]","[matListItemLine]","*","[matListItemMeta]","mat-divider"];var Zt=new N("ListOption"),U=(()=>{class i{_elementRef=_(O);constructor(){}static \u0275fac=function(r){return new(r||i)};static \u0275dir=u({type:i,selectors:[["","matListItemTitle",""]],hostAttrs:[1,"mat-mdc-list-item-title","mdc-list-item__primary-text"]})}return i})(),$=(()=>{class i{_elementRef=_(O);constructor(){}static \u0275fac=function(r){return new(r||i)};static \u0275dir=u({type:i,selectors:[["","matListItemLine",""]],hostAttrs:[1,"mat-mdc-list-item-line","mdc-list-item__secondary-text"]})}return i})(),Yt=(()=>{class i{static \u0275fac=function(r){return new(r||i)};static \u0275dir=u({type:i,selectors:[["","matListItemMeta",""]],hostAttrs:[1,"mat-mdc-list-item-meta","mdc-list-item__end"]})}return i})(),jt=(()=>{class i{_listOption=_(Zt,{optional:!0});constructor(){}_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()==="after"}static \u0275fac=function(r){return new(r||i)};static \u0275dir=u({type:i,hostVars:4,hostBindings:function(r,s){r&2&&D("mdc-list-item__start",s._isAlignedAtStart())("mdc-list-item__end",!s._isAlignedAtStart())}})}return i})(),Jt=(()=>{class i extends jt{static \u0275fac=(()=>{let t;return function(s){return(t||(t=M(i)))(s||i)}})();static \u0275dir=u({type:i,selectors:[["","matListItemAvatar",""]],hostAttrs:[1,"mat-mdc-list-item-avatar"],features:[I]})}return i})(),G=(()=>{class i extends jt{static \u0275fac=(()=>{let t;return function(s){return(t||(t=M(i)))(s||i)}})();static \u0275dir=u({type:i,selectors:[["","matListItemIcon",""]],hostAttrs:[1,"mat-mdc-list-item-icon"],features:[I]})}return i})(),ti=new N("MAT_LIST_CONFIG"),V=(()=>{class i{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=C(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(C(t))}_disabled=q(!1);_defaultOptions=_(ti,{optional:!0});static \u0275fac=function(r){return new(r||i)};static \u0275dir=u({type:i,hostVars:1,hostBindings:function(r,s){r&2&&T("aria-disabled",s.disabled)},inputs:{disableRipple:"disableRipple",disabled:"disabled"}})}return i})(),ii=(()=>{class i{_elementRef=_(O);_ngZone=_(J);_listBase=_(V,{optional:!0});_platform=_(dt);_hostElement;_isButtonElement;_noopAnimations=bt();_avatars;_icons;set lines(t){this._explicitLines=ht(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=C(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(C(t))}_disabled=q(!1);_subscriptions=new X;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){_(pt).load(vt);let t=_(ft,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()==="button",this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute("type")&&this._hostElement.setAttribute("type","button")}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add("mat-mdc-list-item-interactive"),this._rippleRenderer=new xt(this,this._ngZone,this._hostElement,this._platform,_(Y)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(W(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let r=this._explicitLines??this._inferLinesFromContent(),s=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle("mat-mdc-list-item-single-line",r<=1),this._hostElement.classList.toggle("mdc-list-item--with-one-line",r<=1),this._hostElement.classList.toggle("mdc-list-item--with-two-lines",r===2),this._hostElement.classList.toggle("mdc-list-item--with-three-lines",r===3),this._hasUnscopedTextContent){let p=this._titles.length===0&&r===1;s.classList.toggle("mdc-list-item__primary-text",p),s.classList.toggle("mdc-list-item__secondary-text",!p)}else s.classList.remove("mdc-list-item__primary-text"),s.classList.remove("mdc-list-item__secondary-text")}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static \u0275fac=function(r){return new(r||i)};static \u0275dir=u({type:i,contentQueries:function(r,s,p){if(r&1&&H(p,Jt,4)(p,G,4),r&2){let g;k(g=y())&&(s._avatars=g),k(g=y())&&(s._icons=g)}},hostVars:4,hostBindings:function(r,s){r&2&&(T("aria-disabled",s.disabled)("disabled",s._isButtonElement&&s.disabled||null),D("mdc-list-item--disabled",s.disabled))},inputs:{lines:"lines",disableRipple:"disableRipple",disabled:"disabled"}})}return i})();var Nt=(()=>{class i extends V{static \u0275fac=(()=>{let t;return function(s){return(t||(t=M(i)))(s||i)}})();static \u0275cmp=E({type:i,selectors:[["mat-list"]],hostAttrs:[1,"mat-mdc-list","mat-mdc-list-base","mdc-list"],exportAs:["matList"],features:[nt([{provide:V,useExisting:i}]),I],ngContentSelectors:Ut,decls:1,vars:0,template:function(r,s){r&1&&(Q(),v(0))},styles:[$t],encapsulation:2,changeDetection:0})}return i})(),qt=(()=>{class i extends ii{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(t){this._activated=C(t)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName==="A"&&this._activated?"page":null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static \u0275fac=(()=>{let t;return function(s){return(t||(t=M(i)))(s||i)}})();static \u0275cmp=E({type:i,selectors:[["mat-list-item"],["a","mat-list-item",""],["button","mat-list-item",""]],contentQueries:function(r,s,p){if(r&1&&H(p,$,5)(p,U,5)(p,Yt,5),r&2){let g;k(g=y())&&(s._lines=g),k(g=y())&&(s._titles=g),k(g=y())&&(s._meta=g)}},viewQuery:function(r,s){if(r&1&&it(Gt,5)(Kt,5),r&2){let p;k(p=y())&&(s._unscopedContent=p.first),k(p=y())&&(s._itemText=p.first)}},hostAttrs:[1,"mat-mdc-list-item","mdc-list-item"],hostVars:13,hostBindings:function(r,s){r&2&&(T("aria-current",s._getAriaCurrent()),D("mdc-list-item--activated",s.activated)("mdc-list-item--with-leading-avatar",s._avatars.length!==0)("mdc-list-item--with-leading-icon",s._icons.length!==0)("mdc-list-item--with-trailing-meta",s._meta.length!==0)("mat-mdc-list-item-both-leading-and-trailing",s._hasBothLeadingAndTrailing())("_mat-animation-noopable",s._noopAnimations))},inputs:{activated:"activated"},exportAs:["matListItem"],features:[I],ngContentSelectors:Wt,decls:10,vars:0,consts:[["unscopedContent",""],[1,"mdc-list-item__content"],[1,"mat-mdc-list-item-unscoped-content",3,"cdkObserveContent"],[1,"mat-focus-indicator"]],template:function(r,s){r&1&&(Q(Xt),v(0),a(1,"span",1),v(2,1),v(3,2),a(4,"span",2,0),z("cdkObserveContent",function(){return s._updateItemLines(!0)}),v(6,3),n()(),v(7,4),v(8,5),w(9,"div",3))},dependencies:[_t],encapsulation:2,changeDetection:0})}return i})();var Qt=(()=>{class i{static \u0275fac=function(r){return new(r||i)};static \u0275mod=tt({type:i});static \u0275inj=Z({imports:[gt,yt,Tt,ut,j]})}return i})();var ni=(i,e,t)=>({"badge-success":i,"badge-danger":e,"badge-warning":t}),ai=(i,e,t,r)=>({"badge-primary":i,"badge-success":e,"badge-accent":t,"badge-danger":r}),K=(i,e)=>e.id;function oi(i,e){if(i&1&&(a(0,"span",6),o(1),n()),i&2){let t=m();c(),F(" ",t.patient.prenom," ",t.patient.nom," ")}}function ri(i,e){i&1&&(a(0,"div",9),w(1,"mat-spinner",11),a(2,"p",12),o(3," Chargement de votre dossier... "),n()())}function ci(i,e){if(i&1&&(a(0,"div",10)(1,"mat-icon",13),o(2," error_outline "),n(),a(3,"h3",14),o(4," Dossier introuvable "),n(),a(5,"p",12),o(6),n(),a(7,"p",15),o(8," Contactez votre m\xE9decin pour lier votre compte \xE0 votre dossier m\xE9dical. "),n()()),i&2){let t=m();c(6),b(t.erreur)}}function si(i,e){if(i&1&&(a(0,"span",36),o(1),n()),i&2){let t=e.$implicit;c(),b(t)}}function li(i,e){if(i&1&&(a(0,"div",21)(1,"div",34)(2,"mat-icon"),o(3,"warning_amber"),n(),o(4," Allergies connues "),n(),a(5,"div",35),x(6,si,2,1,"span",36,L),n()()),i&2){let t=m(2);c(6),f(t.getAllergies())}}function mi(i,e){if(i&1&&(a(0,"span",36),o(1),n()),i&2){let t=e.$implicit;c(),b(t)}}function di(i,e){if(i&1&&(a(0,"div",22)(1,"div",34)(2,"mat-icon"),o(3,"medical_information"),n(),o(4," Maladies chroniques "),n(),a(5,"div",35),x(6,mi,2,1,"span",36,L),n()()),i&2){let t=m(2);c(6),f(t.getMaladiesActives())}}function hi(i,e){i&1&&(a(0,"mat-icon"),o(1,"folder_shared"),n(),o(2,"\xA0Mon dossier "))}function pi(i,e){if(i&1&&(a(0,"span",42),o(1),n()),i&2){let t=e.$implicit;c(),b(t)}}function _i(i,e){if(i&1&&(a(0,"div",38),x(1,pi,2,1,"span",42,L),n()),i&2){let t=m(3);c(),f(t.getMaladiesActives())}}function gi(i,e){i&1&&(a(0,"p",39),o(1," Aucune maladie chronique d\xE9clar\xE9e "),n())}function ui(i,e){if(i&1&&(a(0,"span",43),o(1),n()),i&2){let t=e.$implicit;c(),b(t)}}function bi(i,e){if(i&1&&(a(0,"div",38),x(1,ui,2,1,"span",43,L),n()),i&2){let t=m(3);c(),f(t.getAllergies())}}function xi(i,e){i&1&&(a(0,"p",39),o(1,"Aucune allergie d\xE9clar\xE9e"),n())}function fi(i,e){if(i&1&&(a(0,"div",41)(1,"strong"),o(2,"Notes du m\xE9decin"),n(),a(3,"p"),o(4),n()()),i&2){let t=m(3);c(4),b(t.patient.anamnese.notes_complementaires)}}function vi(i,e){if(i&1&&(a(0,"div",25)(1,"div",26)(2,"div",27)(3,"mat-icon"),o(4,"medical_information"),n()(),o(5," Mes ant\xE9c\xE9dents m\xE9dicaux "),n(),a(6,"p",37),o(7," Maladies chroniques "),n(),d(8,_i,3,0,"div",38)(9,gi,2,0,"p",39),w(10,"mat-divider",40),a(11,"p",37),o(12," Allergies "),n(),d(13,bi,3,0,"div",38)(14,xi,2,0,"p",39),d(15,fi,5,1,"div",41),n()),i&2){let t=m(2);c(8),h(t.getMaladiesActives().length>0?8:9),c(5),h(t.getAllergies().length>0?13:14),c(2),h(t.patient.anamnese.notes_complementaires?15:-1)}}function ki(i,e){if(i&1&&(a(0,"mat-icon"),o(1,"event_note"),n(),o(2)),i&2){let t=m(2);c(2),l("\xA0 Mes consultations (",t.consultations.length,") ")}}function yi(i,e){i&1&&(a(0,"div",32)(1,"mat-icon",44),o(2," event_note "),n(),a(3,"p",45),o(4," Aucune consultation enregistr\xE9e. "),n()())}function wi(i,e){if(i&1&&(a(0,"div",55)(1,"mat-icon",56),o(2," medication "),n(),a(3,"strong",57),o(4),n(),o(5),a(6,"span",58),o(7),n()()),i&2){let t=e.$implicit;c(4),l(" ",t.medicament," "),c(),l(" \u2014 ",t.posologie," "),c(2),l(" ",t.duree_jours,"j ")}}function Ci(i,e){if(i&1&&(a(0,"div",52)(1,"div",54),o(2," Prescriptions "),n(),x(3,wi,8,3,"div",55,K),n()),i&2){let t=m().$implicit;c(3),f(t.prescriptions)}}function Mi(i,e){if(i&1&&(a(0,"mat-list-item",46)(1,"div",47)(2,"mat-icon",48),o(3," event_note "),n()(),a(4,"div",49),o(5),n(),a(6,"div",50),o(7),a(8,"span",51),o(9),n()(),d(10,Ci,5,0,"div",52),a(11,"div",53),o(12),R(13,"date"),n()(),w(14,"mat-divider")),i&2){let t=e.$implicit,r=m(3);c(5),l(" ",t.motif," "),c(2),F(" ",t.medecin_nom," \xB7 ",t.etablissement_nom," \xA0\xB7\xA0 "),c(),P("ngClass",at(10,ni,t.statut==="stable",t.statut==="critique",t.statut==="soins_palliatifs")),c(),l(" ",r.getStatutLabel(t.statut)," "),c(),h((t.prescriptions==null?null:t.prescriptions.length)>0?10:-1),c(2),l(" ",B(13,7,t.date_consultation,"dd/MM/yyyy HH:mm")," ")}}function Ei(i,e){if(i&1&&x(0,Mi,15,14,null,null,K),i&2){let t=m(2);f(t.consultations)}}function Ii(i,e){i&1&&(a(0,"mat-icon"),o(1,"security"),n(),o(2,"\xA0 Acc\xE8s \xE0 mon dossier "))}function Si(i,e){i&1&&(a(0,"div",32)(1,"mat-icon",44),o(2," history "),n(),a(3,"p",45),o(4," Aucun acc\xE8s enregistr\xE9 pour le moment. "),n()())}function Li(i,e){if(i&1&&(o(0," \xA0\xB7\xA0 "),a(1,"code",61),o(2),n()),i&2){let t=m().$implicit;c(2),l(" ",t.adresse_ip," ")}}function Oi(i,e){if(i&1&&(a(0,"mat-list-item",46)(1,"div",59)(2,"mat-icon",60),o(3),n()(),a(4,"div",49),o(5),n(),a(6,"div",50)(7,"span",51),o(8),n(),o(9),d(10,Li,3,1),n(),a(11,"div",53),o(12),R(13,"date"),n()(),w(14,"mat-divider")),i&2){let t=e.$implicit;c(2),et("color",t.succes?"var(--primary)":"var(--danger)"),c(),l(" ",t.succes?"person_search":"block"," "),c(2),l(" ",t.utilisateur_email||"Utilisateur inconnu"," "),c(2),P("ngClass",ot(12,ai,t.action==="LECTURE",t.action==="CONNEXION",t.action==="CREATION"||t.action==="MODIFICATION",!t.succes)),c(),l(" ",t.action," "),c(),l(" \xA0\xB7\xA0 ",t.ressource," "),c(),h(t.adresse_ip?10:-1),c(2),l(" ",B(13,9,t.timestamp,"dd/MM/yyyy HH:mm:ss")," ")}}function Ai(i,e){if(i&1&&(a(0,"mat-list"),x(1,Oi,15,17,null,null,K),n()),i&2){let t=m(2);c(),f(t.historique)}}function Ti(i,e){if(i&1&&(a(0,"div",16)(1,"div",17)(2,"div",18)(3,"div",19),o(4),n(),a(5,"div")(6,"h2"),o(7),n(),a(8,"p"),o(9),R(10,"date"),n(),a(11,"p"),o(12," Groupe sanguin : "),a(13,"strong"),o(14),n(),o(15),n()()(),a(16,"div",20),d(17,li,8,0,"div",21),d(18,di,8,0,"div",22),n()()(),a(19,"mat-tab-group")(20,"mat-tab"),S(21,hi,3,0,"ng-template",23),a(22,"div",24)(23,"div",25)(24,"div",26)(25,"div",27)(26,"mat-icon"),o(27,"person"),n()(),o(28," Informations personnelles "),n(),a(29,"div",28)(30,"div",29)(31,"span",30),o(32,"T\xE9l\xE9phone"),n(),a(33,"span",31),o(34),n()(),a(35,"div",29)(36,"span",30),o(37,"Adresse"),n(),a(38,"span",31),o(39),n()(),a(40,"div",29)(41,"span",30),o(42,"Profession"),n(),a(43,"span",31),o(44),n()(),a(45,"div",29)(46,"span",30),o(47,"Activit\xE9 physique"),n(),a(48,"span",31),o(49),n()()()(),d(50,vi,16,3,"div",25),n()(),a(51,"mat-tab"),S(52,ki,3,1,"ng-template",23),a(53,"div",24)(54,"div",25)(55,"div",26)(56,"div",27)(57,"mat-icon"),o(58,"event_note"),n()(),o(59," Historique de mes consultations "),n(),d(60,yi,5,0,"div",32)(61,Ei,2,0),n()()(),a(62,"mat-tab"),S(63,Ii,3,0,"ng-template",23),a(64,"div",24)(65,"div",25)(66,"div",26)(67,"div",27)(68,"mat-icon"),o(69,"security"),n()(),o(70," Qui a consult\xE9 mon dossier ? "),n(),a(71,"p",33),o(72," Chaque acc\xE8s \xE0 votre dossier est enregistr\xE9 automatiquement. "),n(),d(73,Si,5,0,"div",32)(74,Ai,3,0,"mat-list"),n()()()()),i&2){let t=m();c(4),b(t.getInitiales()),c(3),F("",t.patient.prenom," ",t.patient.nom),c(2),l(" N\xE9(e) le ",B(10,15,t.patient.date_naissance,"dd/MM/yyyy")," "),c(5),b(t.patient.groupe_sanguin),c(),l(" \xA0\xB7\xA0 N\xB0 ",t.patient.numero_patient," "),c(2),h(t.getAllergies().length>0?17:-1),c(),h(t.getMaladiesActives().length>0?18:-1),c(16),l(" ",t.patient.telephone||"Non renseign\xE9"," "),c(5),l(" ",t.patient.adresse||"Non renseign\xE9"," "),c(5),l(" ",(t.patient.anamnese==null?null:t.patient.anamnese.profession)||"Non renseign\xE9"," "),c(5),l(" ",(t.patient.anamnese==null?null:t.patient.anamnese.activite_physique)==="moderee"?"Mod\xE9r\xE9e":(t.patient.anamnese==null?null:t.patient.anamnese.activite_physique)==="intense"?"Intense":"Aucune"," "),c(),h(t.patient.anamnese?50:-1),c(10),h(t.consultations.length===0?60:61),c(13),h(t.historique.length===0?73:74)}}var Ht=class i{constructor(e,t,r){this.authService=e;this.utilisateurService=t;this.router=r}utilisateur=null;patient=null;consultations=[];chargement=!0;erreur="";historique=[];documents=[];ngOnInit(){this.authService.utilisateur$.subscribe(e=>{this.utilisateur=e}),this.chargerMonDossier(),this.chargerHistorique(),this.chargerDocuments()}chargerDocuments(){this.patient?.id&&this.utilisateurService.getDocumentsPatient(this.patient.id).subscribe({next:e=>{this.documents=e},error:()=>{this.documents=[]}})}getTailleLabel(e){return e<1024?`${e} o`:e<1024*1024?`${(e/1024).toFixed(1)} Ko`:`${(e/(1024*1024)).toFixed(1)} Mo`}chargerHistorique(){this.utilisateurService.getMesAcces().subscribe({next:e=>{console.log("Historique acc\xE8s :",e),this.historique=e},error:e=>{console.error("Erreur historique :",e),this.historique=[]}})}chargerMonDossier(){this.chargement=!0,this.erreur="",this.utilisateurService.getMonDossier().subscribe({next:e=>{console.log("Mon dossier :",e),this.patient=e,e.dossier?.id&&this.chargerConsultations(e.dossier.id),this.chargement=!1},error:e=>{console.error("Erreur dossier :",e),e.status===404?this.erreur="Aucun dossier m\xE9dical trouv\xE9 pour votre compte.":this.erreur="Erreur de chargement. Veuillez r\xE9essayer.",this.chargement=!1}})}chargerConsultations(e){this.utilisateurService.getConsultationsPatient(e).subscribe({next:t=>{this.consultations=t},error:()=>{this.consultations=[]}})}getAllergies(){let e=this.patient?.anamnese?.allergies||this.patient?.allergies||"";return e?e.split(",").map(t=>t.trim()).filter(t=>t.length>0):[]}getMaladiesActives(){let e=this.patient?.anamnese;if(!e)return[];let t=[];return e.diabete&&t.push("Diab\xE8te"),e.hypertension&&t.push("Hypertension"),e.asthme&&t.push("Asthme"),e.maladies_cardiaques&&t.push("Cardiaques"),e.tuberculose&&t.push("Tuberculose"),e.vih_sida&&t.push("VIH/SIDA"),e.drepanocytose&&t.push("Dr\xE9panocytose"),e.epilepsie&&t.push("\xC9pilepsie"),e.cancer&&t.push("Cancer"),e.insuffisance_renale&&t.push("Insuf. r\xE9nale"),t}getStatutLabel(e){switch(e){case"stable":return"Stable";case"critique":return"Critique";case"soins_palliatifs":return"Soins palliatifs";default:return e}}getInitiales(){if(!this.patient)return"?";let e=this.patient.prenom?.charAt(0)||"",t=this.patient.nom?.charAt(0)||"";return`${e}${t}`.toUpperCase()}seDeconnecter(){this.authService.deconnexion()}static \u0275fac=function(t){return new(t||i)(A(mt),A(Bt),A(lt))};static \u0275cmp=E({type:i,selectors:[["app-portail"]],decls:17,vars:4,consts:[[1,"portail-container"],[1,"topbar"],[1,"topbar-brand"],[1,"brand-icon"],[1,"brand-name"],[1,"topbar-right"],[1,"user-name"],["mat-icon-button","","matTooltip","Se d\xE9connecter",2,"color","var(--text-secondary)",3,"click"],[1,"portail-main"],[2,"display","flex","justify-content","center","align-items","center","height","300px","flex-direction","column","gap","1rem"],[2,"text-align","center","padding","3rem"],["diameter","40"],[2,"color","var(--text-secondary)"],[2,"font-size","56px","width","56px","height","56px","color","var(--danger)"],[2,"color","var(--text-primary)","margin","1rem 0 8px"],[2,"font-size","13px","color","var(--text-muted)"],[1,"patient-banner"],[1,"banner-content"],[1,"patient-identite"],[1,"avatar-banner"],[1,"alertes-rapides"],[1,"alerte-bloc","danger"],[1,"alerte-bloc","info"],["mat-tab-label",""],[1,"tab-content"],[1,"section-card"],[1,"section-card-title"],[1,"title-icon"],[1,"info-grid"],[1,"info-item"],[1,"info-label"],[1,"info-value"],[2,"text-align","center","padding","2rem"],[2,"font-size","13px","color","var(--text-secondary)","margin","0 0 1rem"],[1,"alerte-titre"],[1,"chips-row"],[1,"chip-blanc"],[1,"info-label",2,"margin-bottom","10px"],[1,"chips-row",2,"margin-bottom","1rem"],[1,"aucun"],[2,"margin","1rem 0"],[1,"notes-box"],[1,"badge","badge-primary"],[1,"badge","badge-danger"],[2,"font-size","48px","width","48px","height","48px","color","var(--text-muted)"],[2,"color","var(--text-secondary)","margin-top","1rem"],[1,"historique-item"],["matListItemIcon","",1,"avatar","avatar-sm",2,"margin-right","12px","background","var(--primary-soft)"],[2,"font-size","16px","width","16px","height","16px","color","var(--primary)"],["matListItemTitle","",2,"font-size","14px","font-weight","500","color","var(--text-primary)"],["matListItemLine","",2,"font-size","13px","color","var(--text-secondary)"],[1,"badge",2,"font-size","11px","padding","2px 8px",3,"ngClass"],["matListItemLine","",2,"margin-top","6px"],["matListItemLine","",1,"date-acces"],[2,"font-size","11px","font-weight","600","color","var(--text-muted)","text-transform","uppercase","margin-bottom","4px"],[2,"display","flex","align-items","center","gap","6px","font-size","12px","color","var(--text-secondary)","margin-bottom","2px"],[2,"font-size","14px","width","14px","height","14px","color","var(--primary)"],[2,"color","var(--text-primary)"],[1,"badge","badge-primary",2,"font-size","10px","padding","1px 6px"],["matListItemIcon","",1,"avatar","avatar-sm",2,"margin-right","12px"],[2,"font-size","16px","width","16px","height","16px"],[2,"font-size","11px"]],template:function(t,r){t&1&&(a(0,"div",0)(1,"header",1)(2,"div",2)(3,"div",3)(4,"mat-icon"),o(5,"medical_services"),n()(),a(6,"span",4),o(7,"DMP-Hospi"),n()(),a(8,"div",5),d(9,oi,2,2,"span",6),a(10,"button",7),z("click",function(){return r.seDeconnecter()}),a(11,"mat-icon"),o(12,"logout"),n()()()(),a(13,"main",8),d(14,ri,4,0,"div",9),d(15,ci,9,1,"div",10),d(16,Ti,75,18),n()()),t&2&&(c(9),h(r.patient?9:-1),c(5),h(r.chargement?14:-1),c(),h(!r.chargement&&r.erreur?15:-1),c(),h(!r.chargement&&r.patient&&!r.erreur?16:-1))},dependencies:[st,rt,Pt,wt,kt,Mt,Ct,Rt,zt,Dt,Ft,St,j,Lt,Qt,Nt,qt,G,$,U,At,Ot,It,Et,ct],styles:[".portail-container[_ngcontent-%COMP%]{min-height:100vh;background:var(--bg)}.topbar[_ngcontent-%COMP%]{background:var(--surface);border-bottom:1px solid var(--border);padding:0 2rem;height:64px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:100;box-shadow:var(--shadow-sm)}.topbar-brand[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px}.topbar-brand[_ngcontent-%COMP%]   .brand-icon[_ngcontent-%COMP%]{width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,var(--primary-light),var(--primary-dark));display:flex;align-items:center;justify-content:center}.topbar-brand[_ngcontent-%COMP%]   .brand-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:#fff;font-size:20px;width:20px;height:20px}.topbar-brand[_ngcontent-%COMP%]   .brand-name[_ngcontent-%COMP%]{font-size:18px;font-weight:700;color:var(--text-primary)}.topbar-right[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px}.topbar-right[_ngcontent-%COMP%]   .user-name[_ngcontent-%COMP%]{font-size:14px;font-weight:500;color:var(--text-secondary)}.portail-main[_ngcontent-%COMP%]{max-width:900px;margin:0 auto;padding:2rem;display:flex;flex-direction:column;gap:1.25rem}.patient-banner[_ngcontent-%COMP%]{background:linear-gradient(135deg,var(--primary-dark),var(--primary-light),var(--accent));border-radius:var(--radius-xl);padding:2rem;color:#fff;box-shadow:var(--shadow-lg)}.banner-content[_ngcontent-%COMP%]{display:flex;gap:2rem;flex-wrap:wrap;align-items:flex-start}.patient-identite[_ngcontent-%COMP%]{display:flex;align-items:center;gap:16px;min-width:240px}.patient-identite[_ngcontent-%COMP%]   .avatar-banner[_ngcontent-%COMP%]{width:60px;height:60px;border-radius:16px;background:#fff3;border:2px solid rgba(255,255,255,.3);display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:#fff;flex-shrink:0}.patient-identite[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:20px;font-weight:700;margin:0 0 4px;color:#fff}.patient-identite[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:13px;color:#fffc;margin:2px 0}.alertes-rapides[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column;gap:10px}.alerte-bloc[_ngcontent-%COMP%]{padding:12px 16px;border-radius:var(--radius-md);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}.alerte-bloc.danger[_ngcontent-%COMP%]{background:#c6282833;border:1px solid rgba(255,255,255,.2)}.alerte-bloc.info[_ngcontent-%COMP%]{background:#ffffff26;border:1px solid rgba(255,255,255,.2)}.alerte-titre[_ngcontent-%COMP%]{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:#ffffffb3;margin-bottom:8px;text-transform:uppercase;letter-spacing:.05em}.alerte-titre[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:14px;width:14px;height:14px}.chips-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:6px}.chip-blanc[_ngcontent-%COMP%]{display:inline-flex;padding:3px 12px;border-radius:var(--radius-full);font-size:12px;font-weight:600;background:#fff3;color:#fff;border:1px solid rgba(255,255,255,.3)}.tab-content[_ngcontent-%COMP%]{padding:1.5rem 0;display:flex;flex-direction:column;gap:1.25rem}.section-card[_ngcontent-%COMP%]{background:var(--surface);border-radius:var(--radius-lg);border:1px solid var(--border);box-shadow:var(--shadow-sm);padding:1.5rem}.section-card-title[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;font-size:15px;font-weight:600;color:var(--text-primary);margin-bottom:1.25rem;padding-bottom:1rem;border-bottom:1px solid var(--border)}.section-card-title[_ngcontent-%COMP%]   .title-icon[_ngcontent-%COMP%]{width:34px;height:34px;border-radius:var(--radius-sm);background:var(--primary-soft);display:flex;align-items:center;justify-content:center}.section-card-title[_ngcontent-%COMP%]   .title-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:var(--primary);font-size:18px;width:18px;height:18px}.info-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;gap:1.25rem}.info-item[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:6px}.info-label[_ngcontent-%COMP%]{font-size:11px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em}.info-value[_ngcontent-%COMP%]{font-size:14px;color:var(--text-primary);font-weight:500}.aucun[_ngcontent-%COMP%]{font-size:13px;color:var(--text-muted);font-style:italic;padding:8px 0}.notes-box[_ngcontent-%COMP%]{background:var(--primary-soft);border-radius:var(--radius-md);padding:14px 18px;border-left:3px solid var(--primary);margin-top:1rem}.notes-box[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font-size:12px;font-weight:600;color:var(--primary);text-transform:uppercase;letter-spacing:.05em;display:block;margin-bottom:6px}.notes-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:14px;color:var(--text-primary);margin:0;line-height:1.6}.historique-item[_ngcontent-%COMP%]{height:auto!important;padding:14px 0!important;border-bottom:1px solid var(--border)}.historique-item[_ngcontent-%COMP%]:last-child{border-bottom:none}.date-acces[_ngcontent-%COMP%]{font-size:12px;color:var(--text-muted);margin-top:2px}"]})};export{Ht as Portail};
