import{a as Re,b as Ge,c as Le}from"./chunk-A6VYXL6Z.js";import{a as je,b as Xe}from"./chunk-SZATHEDX.js";import"./chunk-6KBX6VF2.js";import{a as Ve}from"./chunk-6ZD22KDD.js";import{a as Ae,b as Te,c as ze,d as De,e as Ne}from"./chunk-VJKNOXO3.js";import{b as qe}from"./chunk-RADTBI3J.js";import{a as ve,b as ge,c as ye}from"./chunk-5O56AHWX.js";import{a as Be}from"./chunk-6ANNEKYH.js";import"./chunk-B6QMCZFA.js";import"./chunk-Q3JLTG7D.js";import{a as Pe,b as Oe}from"./chunk-WZGIYQHF.js";import{A as fe,a as ae,b as ie,c as ce,d as _,g as oe,h as re,k as me,m as de,n as le,q as se,s as he,u as xe,v as _e}from"./chunk-QI4H6OVJ.js";import{A as ke,K as ue,N as Ce,O as Ee,P as Se,R as Me,S as Ie,T as we,U as Fe,j as be,v as pe}from"./chunk-OWZCDA44.js";import{d as Y,e as ee,h as te,r as ne}from"./chunk-SRMU26S2.js";import{$a as x,Db as V,Gb as k,Jb as y,Kb as C,Ma as r,Mb as j,Nb as I,Ob as w,R as A,Sb as X,T,Ub as g,V as z,Va as v,Vb as U,Wb as a,X as p,Xb as H,Yb as Q,ab as L,ca as D,da as N,dc as Z,eb as S,ec as b,ia as E,ja as q,jc as $,ma as B,mb as M,qa as R,rc as K,sa as G,sb as d,tb as e,ub as t,vb as m,vc as J,yc as u,zc as W}from"./chunk-CLLTRMAH.js";import"./chunk-7CGTOI24.js";var We=["mat-internal-form-field",""],Ye=["*"],He=(()=>{class o{labelPosition="after";static \u0275fac=function(c){return new(c||o)};static \u0275cmp=x({type:o,selectors:[["div","mat-internal-form-field",""]],hostAttrs:[1,"mdc-form-field","mat-internal-form-field"],hostVars:2,hostBindings:function(c,i){c&2&&g("mdc-form-field--align-end",i.labelPosition==="before")},inputs:{labelPosition:"labelPosition"},attrs:We,ngContentSelectors:Ye,decls:1,vars:0,template:function(c,i){c&1&&(y(),C(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2,changeDetection:0})}return o})();var et=["input"],tt=["label"],nt=["*"],F={color:"accent",clickAction:"check-indeterminate",disabledInteractive:!1},at=new z("mat-checkbox-default-options",{providedIn:"root",factory:()=>F}),l=(function(o){return o[o.Init=0]="Init",o[o.Checked=1]="Checked",o[o.Unchecked=2]="Unchecked",o[o.Indeterminate=3]="Indeterminate",o})(l||{}),P=class{source;checked},O=(()=>{class o{_elementRef=p(G);_changeDetectorRef=p(J);_ngZone=p(q);_animationsDisabled=ue();_options=p(at,{optional:!0});focus(){this._inputElement.nativeElement.focus()}_createChangeEvent(n){let c=new P;return c.source=this,c.checked=n,c}_getAnimationTargetElement(){return this._inputElement?.nativeElement}_animationClasses={uncheckedToChecked:"mdc-checkbox--anim-unchecked-checked",uncheckedToIndeterminate:"mdc-checkbox--anim-unchecked-indeterminate",checkedToUnchecked:"mdc-checkbox--anim-checked-unchecked",checkedToIndeterminate:"mdc-checkbox--anim-checked-indeterminate",indeterminateToChecked:"mdc-checkbox--anim-indeterminate-checked",indeterminateToUnchecked:"mdc-checkbox--anim-indeterminate-unchecked"};ariaLabel="";ariaLabelledby=null;ariaDescribedby;ariaExpanded;ariaControls;ariaOwns;_uniqueId;id;get inputId(){return`${this.id||this._uniqueId}-input`}required=!1;labelPosition="after";name=null;change=new E;indeterminateChange=new E;value;disableRipple=!1;_inputElement;_labelElement;tabIndex;color;disabledInteractive;_onTouched=()=>{};_currentAnimationClass="";_currentCheckState=l.Init;_controlValueAccessorChangeFn=()=>{};_validatorChangeFn=()=>{};constructor(){p(be).load(Ee);let n=p(new K("tabindex"),{optional:!0});this._options=this._options||F,this.color=this._options.color||F.color,this.tabIndex=n==null?0:parseInt(n)||0,this.id=this._uniqueId=p(pe).getId("mat-mdc-checkbox-"),this.disabledInteractive=this._options?.disabledInteractive??!1}ngOnChanges(n){n.required&&this._validatorChangeFn()}ngAfterViewInit(){this._syncIndeterminate(this.indeterminate)}get checked(){return this._checked}set checked(n){n!=this.checked&&(this._checked=n,this._changeDetectorRef.markForCheck())}_checked=!1;get disabled(){return this._disabled}set disabled(n){n!==this.disabled&&(this._disabled=n,this._changeDetectorRef.markForCheck())}_disabled=!1;get indeterminate(){return this._indeterminate()}set indeterminate(n){let c=n!=this._indeterminate();this._indeterminate.set(n),c&&(n?this._transitionCheckState(l.Indeterminate):this._transitionCheckState(this.checked?l.Checked:l.Unchecked),this.indeterminateChange.emit(n)),this._syncIndeterminate(n)}_indeterminate=B(!1);_isRippleDisabled(){return this.disableRipple||this.disabled}_onLabelTextChange(){this._changeDetectorRef.detectChanges()}writeValue(n){this.checked=!!n}registerOnChange(n){this._controlValueAccessorChangeFn=n}registerOnTouched(n){this._onTouched=n}setDisabledState(n){this.disabled=n}validate(n){return this.required&&n.value!==!0?{required:!0}:null}registerOnValidatorChange(n){this._validatorChangeFn=n}_transitionCheckState(n){let c=this._currentCheckState,i=this._getAnimationTargetElement();if(!(c===n||!i)&&(this._currentAnimationClass&&i.classList.remove(this._currentAnimationClass),this._currentAnimationClass=this._getAnimationClassForCheckStateTransition(c,n),this._currentCheckState=n,this._currentAnimationClass.length>0)){i.classList.add(this._currentAnimationClass);let s=this._currentAnimationClass;this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{i.classList.remove(s)},1e3)})}}_emitChangeEvent(){this._controlValueAccessorChangeFn(this.checked),this.change.emit(this._createChangeEvent(this.checked)),this._inputElement&&(this._inputElement.nativeElement.checked=this.checked)}toggle(){this.checked=!this.checked,this._controlValueAccessorChangeFn(this.checked)}_handleInputClick(){let n=this._options?.clickAction;!this.disabled&&n!=="noop"?(this.indeterminate&&n!=="check"&&Promise.resolve().then(()=>{this._indeterminate.set(!1),this.indeterminateChange.emit(!1)}),this._checked=!this._checked,this._transitionCheckState(this._checked?l.Checked:l.Unchecked),this._emitChangeEvent()):(this.disabled&&this.disabledInteractive||!this.disabled&&n==="noop")&&(this._inputElement.nativeElement.checked=this.checked,this._inputElement.nativeElement.indeterminate=this.indeterminate)}_onInteractionEvent(n){n.stopPropagation()}_onBlur(){Promise.resolve().then(()=>{this._onTouched(),this._changeDetectorRef.markForCheck()})}_getAnimationClassForCheckStateTransition(n,c){if(this._animationsDisabled)return"";switch(n){case l.Init:if(c===l.Checked)return this._animationClasses.uncheckedToChecked;if(c==l.Indeterminate)return this._checked?this._animationClasses.checkedToIndeterminate:this._animationClasses.uncheckedToIndeterminate;break;case l.Unchecked:return c===l.Checked?this._animationClasses.uncheckedToChecked:this._animationClasses.uncheckedToIndeterminate;case l.Checked:return c===l.Unchecked?this._animationClasses.checkedToUnchecked:this._animationClasses.checkedToIndeterminate;case l.Indeterminate:return c===l.Checked?this._animationClasses.indeterminateToChecked:this._animationClasses.indeterminateToUnchecked}return""}_syncIndeterminate(n){let c=this._inputElement;c&&(c.nativeElement.indeterminate=n)}_onInputClick(){this._handleInputClick()}_onTouchTargetClick(){this._handleInputClick(),this.disabled||this._inputElement.nativeElement.focus()}_preventBubblingFromLabel(n){n.target&&this._labelElement.nativeElement.contains(n.target)&&n.stopPropagation()}static \u0275fac=function(c){return new(c||o)};static \u0275cmp=x({type:o,selectors:[["mat-checkbox"]],viewQuery:function(c,i){if(c&1&&j(et,5)(tt,5),c&2){let s;I(s=w())&&(i._inputElement=s.first),I(s=w())&&(i._labelElement=s.first)}},hostAttrs:[1,"mat-mdc-checkbox"],hostVars:16,hostBindings:function(c,i){c&2&&(V("id",i.id),M("tabindex",null)("aria-label",null)("aria-labelledby",null),U(i.color?"mat-"+i.color:"mat-accent"),g("_mat-animation-noopable",i._animationsDisabled)("mdc-checkbox--disabled",i.disabled)("mat-mdc-checkbox-disabled",i.disabled)("mat-mdc-checkbox-checked",i.checked)("mat-mdc-checkbox-disabled-interactive",i.disabledInteractive))},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],ariaExpanded:[2,"aria-expanded","ariaExpanded",u],ariaControls:[0,"aria-controls","ariaControls"],ariaOwns:[0,"aria-owns","ariaOwns"],id:"id",required:[2,"required","required",u],labelPosition:"labelPosition",name:"name",value:"value",disableRipple:[2,"disableRipple","disableRipple",u],tabIndex:[2,"tabIndex","tabIndex",n=>n==null?void 0:W(n)],color:"color",disabledInteractive:[2,"disabledInteractive","disabledInteractive",u],checked:[2,"checked","checked",u],disabled:[2,"disabled","disabled",u],indeterminate:[2,"indeterminate","indeterminate",u]},outputs:{change:"change",indeterminateChange:"indeterminateChange"},exportAs:["matCheckbox"],features:[Z([{provide:ae,useExisting:A(()=>o),multi:!0},{provide:ce,useExisting:o,multi:!0}]),R],ngContentSelectors:nt,decls:15,vars:23,consts:[["checkbox",""],["input",""],["label",""],["mat-internal-form-field","",3,"click","labelPosition"],[1,"mdc-checkbox"],["aria-hidden","true",1,"mat-mdc-checkbox-touch-target",3,"click"],["type","checkbox",1,"mdc-checkbox__native-control",3,"blur","click","change","checked","indeterminate","disabled","id","required","tabIndex"],["aria-hidden","true",1,"mdc-checkbox__ripple"],["aria-hidden","true",1,"mdc-checkbox__background"],["focusable","false","viewBox","0 0 24 24",1,"mdc-checkbox__checkmark"],["fill","none","d","M1.73,12.91 8.1,19.28 22.79,4.59",1,"mdc-checkbox__checkmark-path"],[1,"mdc-checkbox__mixedmark"],["mat-ripple","","aria-hidden","true",1,"mat-mdc-checkbox-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mdc-label",3,"for"]],template:function(c,i){if(c&1&&(y(),e(0,"div",3),k("click",function(f){return i._preventBubblingFromLabel(f)}),e(1,"div",4,0)(3,"div",5),k("click",function(){return i._onTouchTargetClick()}),t(),e(4,"input",6,1),k("blur",function(){return i._onBlur()})("click",function(){return i._onInputClick()})("change",function(f){return i._onInteractionEvent(f)}),t(),m(6,"div",7),e(7,"div",8),D(),e(8,"svg",9),m(9,"path",10),t(),N(),m(10,"div",11),t(),m(11,"div",12),t(),e(12,"label",13,2),C(14),t()()),c&2){let s=X(2);d("labelPosition",i.labelPosition),r(4),g("mdc-checkbox--selected",i.checked),d("checked",i.checked)("indeterminate",i.indeterminate)("disabled",i.disabled&&!i.disabledInteractive)("id",i.inputId)("required",i.required)("tabIndex",i.disabled&&!i.disabledInteractive?-1:i.tabIndex),M("aria-label",i.ariaLabel||null)("aria-labelledby",i.ariaLabelledby)("aria-describedby",i.ariaDescribedby)("aria-checked",i.indeterminate?"mixed":null)("aria-controls",i.ariaControls)("aria-disabled",i.disabled&&i.disabledInteractive?!0:null)("aria-expanded",i.ariaExpanded)("aria-owns",i.ariaOwns)("name",i.name)("value",i.value),r(7),d("matRippleTrigger",s)("matRippleDisabled",i.disableRipple||i.disabled)("matRippleCentered",!0),r(),d("for",i.inputId)}},dependencies:[Ce,He],styles:[`.mdc-checkbox {
  display: inline-block;
  position: relative;
  flex: 0 0 18px;
  box-sizing: content-box;
  width: 18px;
  height: 18px;
  line-height: 0;
  white-space: nowrap;
  cursor: pointer;
  vertical-align: bottom;
  padding: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  margin: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
}
.mdc-checkbox:hover > .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:hover > .mat-mdc-checkbox-ripple > .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-focus-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-focus-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-pressed-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-pressed-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-hover-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-hover-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-focus-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-focus-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-pressed-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-pressed-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--mat-checkbox-state-layer-size, 40px);
  height: var(--mat-checkbox-state-layer-size, 40px);
  top: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
  right: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
  left: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
}

.mdc-checkbox--disabled {
  cursor: default;
  pointer-events: none;
}

.mdc-checkbox__background {
  display: inline-flex;
  position: absolute;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-radius: 2px;
  background-color: transparent;
  pointer-events: none;
  will-change: background-color, border-color;
  transition: background-color 90ms cubic-bezier(0.4, 0, 0.6, 1), border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
  -webkit-print-color-adjust: exact;
  color-adjust: exact;
  border-color: var(--mat-checkbox-unselected-icon-color, var(--mat-sys-on-surface-variant));
  top: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  left: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
}

.mdc-checkbox__native-control:enabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:enabled:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox--disabled .mdc-checkbox__background {
  border-color: var(--mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}
@media (forced-colors: active) {
  .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
  .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-unselected-hover-icon-color, var(--mat-sys-on-surface));
  background-color: transparent;
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-hover-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-hover-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox__native-control:focus:focus:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-unselected-focus-icon-color, var(--mat-sys-on-surface));
}

.mdc-checkbox__native-control:focus:focus:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-focus-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-focus-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
  border-color: var(--mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
    border-color: GrayText;
  }
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}

.mdc-checkbox__checkmark {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  opacity: 0;
  transition: opacity 180ms cubic-bezier(0.4, 0, 0.6, 1);
  color: var(--mat-checkbox-selected-checkmark-color, var(--mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__checkmark {
    color: CanvasText;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
  color: var(--mat-checkbox-disabled-selected-checkmark-color, var(--mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
    color: GrayText;
  }
}

.mdc-checkbox__checkmark-path {
  transition: stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.6, 1);
  stroke: currentColor;
  stroke-width: 3.12px;
  stroke-dashoffset: 29.7833385;
  stroke-dasharray: 29.7833385;
}

.mdc-checkbox__mixedmark {
  width: 100%;
  height: 0;
  transform: scaleX(0) rotate(0deg);
  border-width: 1px;
  border-style: solid;
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  border-color: var(--mat-checkbox-selected-checkmark-color, var(--mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__mixedmark {
    margin: 0 1px;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
  border-color: var(--mat-checkbox-disabled-selected-checkmark-color, var(--mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
    border-color: GrayText;
  }
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__background,
.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__background,
.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__background,
.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__background {
  animation-duration: 180ms;
  animation-timing-function: linear;
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-unchecked-checked-checkmark-path 180ms linear;
  transition: none;
}

.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-unchecked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-checked-unchecked-checkmark-path 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__checkmark {
  animation: mdc-checkbox-checked-indeterminate-checkmark 90ms linear;
  transition: none;
}
.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-checked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__checkmark {
  animation: mdc-checkbox-indeterminate-checked-checkmark 500ms linear;
  transition: none;
}
.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-checked-mixedmark 500ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-unchecked-mixedmark 300ms linear;
  transition: none;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path {
  stroke-dashoffset: 0;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transition: opacity 180ms cubic-bezier(0, 0, 0.2, 1), transform 180ms cubic-bezier(0, 0, 0.2, 1);
  opacity: 1;
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(-45deg);
}

.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(0deg);
  opacity: 1;
}

@keyframes mdc-checkbox-unchecked-checked-checkmark-path {
  0%, 50% {
    stroke-dashoffset: 29.7833385;
  }
  50% {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  100% {
    stroke-dashoffset: 0;
  }
}
@keyframes mdc-checkbox-unchecked-indeterminate-mixedmark {
  0%, 68.2% {
    transform: scaleX(0);
  }
  68.2% {
    animation-timing-function: cubic-bezier(0, 0, 0, 1);
  }
  100% {
    transform: scaleX(1);
  }
}
@keyframes mdc-checkbox-checked-unchecked-checkmark-path {
  from {
    animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
    opacity: 1;
    stroke-dashoffset: 0;
  }
  to {
    opacity: 0;
    stroke-dashoffset: -29.7833385;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-checkmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(45deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-checkmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(45deg);
    opacity: 0;
  }
  to {
    transform: rotate(360deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(-45deg);
    opacity: 0;
  }
  to {
    transform: rotate(0deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(315deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-unchecked-mixedmark {
  0% {
    animation-timing-function: linear;
    transform: scaleX(1);
    opacity: 1;
  }
  32.8%, 100% {
    transform: scaleX(0);
    opacity: 0;
  }
}
.mat-mdc-checkbox {
  display: inline-block;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-touch-target,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__native-control,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__ripple,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-checkbox label {
  cursor: pointer;
}
.mat-mdc-checkbox .mat-internal-form-field {
  color: var(--mat-checkbox-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-checkbox-label-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-checkbox-label-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-checkbox-label-text-size, var(--mat-sys-body-medium-size));
  letter-spacing: var(--mat-checkbox-label-text-tracking, var(--mat-sys-body-medium-tracking));
  font-weight: var(--mat-checkbox-label-text-weight, var(--mat-sys-body-medium-weight));
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive input {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
  cursor: default;
  color: var(--mat-checkbox-disabled-label-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
    color: GrayText;
  }
}
.mat-mdc-checkbox label:empty {
  display: none;
}
.mat-mdc-checkbox .mdc-checkbox__ripple {
  opacity: 0;
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple,
.mdc-checkbox__ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-checkbox .mat-mdc-checkbox-ripple:not(:empty),
.mdc-checkbox__ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-mdc-checkbox-ripple .mat-ripple-element {
  opacity: 0.1;
}

.mat-mdc-checkbox-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--mat-checkbox-touch-target-size, 48px);
  width: var(--mat-checkbox-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--mat-checkbox-touch-target-display, block);
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple::before {
  border-radius: 50%;
}

.mdc-checkbox__native-control:focus-visible ~ .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2,changeDetection:0})}return o})(),Qe=(()=>{class o{static \u0275fac=function(c){return new(c||o)};static \u0275mod=L({type:o});static \u0275inj=T({imports:[O,ke]})}return o})();var ct=()=>({key:"diabete",label:"Diab\xE8te"}),ot=()=>({key:"hypertension",label:"Hypertension"}),rt=()=>({key:"asthme",label:"Asthme"}),mt=()=>({key:"maladies_cardiaques",label:"Maladies cardiaques"}),dt=()=>({key:"tuberculose",label:"Tuberculose"}),lt=()=>({key:"vih_sida",label:"VIH / SIDA"}),st=()=>({key:"drepanocytose",label:"Dr\xE9panocytose"}),ht=()=>({key:"epilepsie",label:"\xC9pilepsie"}),bt=()=>({key:"cancer",label:"Cancer"}),pt=()=>({key:"insuffisance_renale",label:"Insuffisance r\xE9nale"}),kt=(o,h,n,c,i,s,f,$e,Ke,Je)=>[o,h,n,c,i,s,f,$e,Ke,Je];function ut(o,h){if(o&1&&(e(0,"label",40),m(1,"mat-checkbox",62),e(2,"span"),a(3),t()()),o&2){let n=h.$implicit;r(),d("formControlName",n.key),r(2),H(n.label)}}function xt(o,h){o&1&&m(0,"mat-spinner",63)}function _t(o,h){o&1&&(e(0,"mat-icon"),a(1,"save"),t())}var Ze=class o{constructor(h,n,c,i){this.fb=h;this.router=n;this.dossierService=c;this.snackBar=i}etape1;etape2;etape3;etape4;chargement=!1;ngOnInit(){this.etape1=this.fb.group({nom:["",_.required],prenom:["",_.required],date_naissance:["",_.required],telephone:["",_.required],adresse:[""],groupe_sanguin:["INCONNU",_.required]}),this.etape2=this.fb.group({diabete:[!1],hypertension:[!1],asthme:[!1],maladies_cardiaques:[!1],tuberculose:[!1],vih_sida:[!1],drepanocytose:[!1],epilepsie:[!1],cancer:[!1],insuffisance_renale:[!1],autre_maladie:[""]}),this.etape3=this.fb.group({diabete_familial:[!1],cancer_familial:[!1],hypertension_familiale:[!1],maladies_cardiaques_familiales:[!1],allergies:[""]}),this.etape4=this.fb.group({fumeur:[!1],alcool:[!1],activite_physique:["moderee"],profession:[""],notes_complementaires:[""]})}soumettre(){if(this.etape1.invalid||this.etape2.invalid||this.etape3.invalid||this.etape4.invalid)return;this.chargement=!0;let h={numero_patient:`PAT-${Date.now()}`,nom:this.etape1.value.nom,prenom:this.etape1.value.prenom,date_naissance:this.etape1.value.date_naissance,telephone:this.etape1.value.telephone,adresse:this.etape1.value.adresse||"",groupe_sanguin:this.etape1.value.groupe_sanguin,diabete:this.etape2.value.diabete,hypertension:this.etape2.value.hypertension,asthme:this.etape2.value.asthme,maladies_cardiaques:this.etape2.value.maladies_cardiaques,tuberculose:this.etape2.value.tuberculose,vih_sida:this.etape2.value.vih_sida,drepanocytose:this.etape2.value.drepanocytose,epilepsie:this.etape2.value.epilepsie,cancer:this.etape2.value.cancer,insuffisance_renale:this.etape2.value.insuffisance_renale,autre_maladie:this.etape2.value.autre_maladie||"",diabete_familial:this.etape3.value.diabete_familial,cancer_familial:this.etape3.value.cancer_familial,hypertension_familiale:this.etape3.value.hypertension_familiale,maladies_cardiaques_familiales:this.etape3.value.maladies_cardiaques_familiales,allergies:this.etape3.value.allergies||"",fumeur:this.etape4.value.fumeur,alcool:this.etape4.value.alcool,activite_physique:this.etape4.value.activite_physique,profession:this.etape4.value.profession||"",notes_complementaires:this.etape4.value.notes_complementaires||""};console.log("Donn\xE9es envoy\xE9es :",h),this.dossierService.creerPatient(h).subscribe({next:n=>{this.chargement=!1,this.snackBar.open(`Dossier cr\xE9\xE9 \u2014 N\xB0 ${n.numero_patient}`,"Fermer",{duration:4e3}),this.router.navigate(["/medecin/patients"])},error:n=>{this.chargement=!1,console.error("Erreur cr\xE9ation :",n.error),this.snackBar.open("Erreur lors de la cr\xE9ation du dossier.","Fermer",{duration:4e3})}})}annuler(){this.router.navigate(["/medecin"])}static \u0275fac=function(n){return new(n||o)(v(se),v(ne),v(Be),v(je))};static \u0275cmp=x({type:o,selectors:[["app-anamnese-form"]],decls:212,vars:35,consts:[["stepper",""],[1,"anamnese-container"],[1,"page-header"],["mat-icon-button","",2,"color","var(--text-secondary)",3,"click"],[1,"anamnese-main"],[1,"stepper-wrapper"],["orientation","horizontal","linear",""],["label","Identit\xE9",3,"stepControl"],[3,"formGroup"],[1,"section-header"],[1,"section-icon"],[1,"section-info"],[1,"field-row"],["appearance","outline"],["matInput","","formControlName","nom"],["matInput","","formControlName","prenom"],["matInput","","type","date","formControlName","date_naissance"],["formControlName","groupe_sanguin"],["value","A+"],["value","A-"],["value","B+"],["value","B-"],["value","AB+"],["value","AB-"],["value","O+"],["value","O-"],["value","INCONNU"],["matInput","","formControlName","telephone","placeholder","+237 6XX XXX XXX"],["matInput","","formControlName","adresse","placeholder","Ville, Quartier"],[1,"step-actions"],["mat-button","","type","button",2,"color","var(--text-secondary)",3,"click"],["mat-raised-button","","color","primary","matStepperNext","",1,"btn-submit",3,"disabled"],["label","Maladies",3,"stepControl"],[1,"check-grid"],["class","check-item-card",4,"ngFor","ngForOf"],["appearance","outline",2,"width","100%"],["matInput","","formControlName","autre_maladie","placeholder","Pr\xE9cisez si n\xE9cessaire"],["mat-button","","matStepperPrevious","",2,"color","var(--text-secondary)"],["mat-raised-button","","color","primary","matStepperNext","",1,"btn-submit"],["label","Ant\xE9c\xE9dents",3,"stepControl"],[1,"check-item-card"],["formControlName","diabete_familial"],["formControlName","cancer_familial"],["formControlName","hypertension_familiale"],["formControlName","maladies_cardiaques_familiales"],[1,"section-header",2,"margin-top","1.5rem"],["matInput","","formControlName","allergies","rows","3","placeholder","Ex: P\xE9nicilline, Aspirine, Lactose..."],["label","Mode de vie",3,"stepControl"],[1,"check-row"],[1,"check-item-card",2,"flex","1","min-width","180px"],["formControlName","fumeur"],["formControlName","alcool"],[1,"field-row",2,"margin-top","8px"],["formControlName","activite_physique"],["value","aucune"],["value","moderee"],["value","intense"],["matInput","","formControlName","profession","placeholder","Ex: Enseignant..."],["matInput","","formControlName","notes_complementaires","rows","4","placeholder","Informations importantes..."],["mat-raised-button","","color","primary",1,"btn-submit",3,"click","disabled"],["diameter","20",4,"ngIf"],[4,"ngIf"],[3,"formControlName"],["diameter","20"]],template:function(n,c){n&1&&(e(0,"div",1)(1,"header",2)(2,"button",3),k("click",function(){return c.annuler()}),e(3,"mat-icon"),a(4,"arrow_back"),t()(),e(5,"div")(6,"h2"),a(7,"Nouveau patient"),t(),e(8,"p"),a(9,"Cr\xE9ation du dossier m\xE9dical complet"),t()()(),e(10,"div",4)(11,"div",5)(12,"mat-stepper",6,0)(14,"mat-step",7)(15,"form",8)(16,"div",9)(17,"div",10)(18,"mat-icon"),a(19,"person"),t()(),e(20,"div",11)(21,"h3"),a(22,"Informations g\xE9n\xE9rales"),t(),e(23,"p"),a(24,"Identit\xE9 et coordonn\xE9es du patient"),t()()(),e(25,"div",12)(26,"mat-form-field",13)(27,"mat-label"),a(28,"Nom de famille"),t(),m(29,"input",14),e(30,"mat-error"),a(31,"Obligatoire"),t()(),e(32,"mat-form-field",13)(33,"mat-label"),a(34,"Pr\xE9nom"),t(),m(35,"input",15),e(36,"mat-error"),a(37,"Obligatoire"),t()()(),e(38,"div",12)(39,"mat-form-field",13)(40,"mat-label"),a(41,"Date de naissance"),t(),m(42,"input",16),e(43,"mat-error"),a(44,"Obligatoire"),t()(),e(45,"mat-form-field",13)(46,"mat-label"),a(47,"Groupe sanguin"),t(),e(48,"mat-select",17)(49,"mat-option",18),a(50,"A+"),t(),e(51,"mat-option",19),a(52,"A-"),t(),e(53,"mat-option",20),a(54,"B+"),t(),e(55,"mat-option",21),a(56,"B-"),t(),e(57,"mat-option",22),a(58,"AB+"),t(),e(59,"mat-option",23),a(60,"AB-"),t(),e(61,"mat-option",24),a(62,"O+"),t(),e(63,"mat-option",25),a(64,"O-"),t(),e(65,"mat-option",26),a(66,"Inconnu"),t()()()(),e(67,"div",12)(68,"mat-form-field",13)(69,"mat-label"),a(70,"T\xE9l\xE9phone"),t(),m(71,"input",27),e(72,"mat-error"),a(73,"Obligatoire"),t()(),e(74,"mat-form-field",13)(75,"mat-label"),a(76,"Adresse"),t(),m(77,"input",28),t()(),e(78,"div",29)(79,"button",30),k("click",function(){return c.annuler()}),a(80," Annuler "),t(),e(81,"button",31),a(82," Suivant "),e(83,"mat-icon"),a(84,"arrow_forward"),t()()()()(),e(85,"mat-step",32)(86,"form",8)(87,"div",9)(88,"div",10)(89,"mat-icon"),a(90,"medical_information"),t()(),e(91,"div",11)(92,"h3"),a(93,"Maladies chroniques"),t(),e(94,"p"),a(95,"Cochez toutes les maladies dont souffre le patient"),t()()(),e(96,"div",33),S(97,ut,4,2,"label",34),t(),e(98,"mat-form-field",35)(99,"mat-label"),a(100,"Autre maladie non list\xE9e"),t(),m(101,"input",36),t(),e(102,"div",29)(103,"button",37)(104,"mat-icon"),a(105,"arrow_back"),t(),a(106," Pr\xE9c\xE9dent "),t(),e(107,"button",38),a(108," Suivant "),e(109,"mat-icon"),a(110,"arrow_forward"),t()()()()(),e(111,"mat-step",39)(112,"form",8)(113,"div",9)(114,"div",10)(115,"mat-icon"),a(116,"family_restroom"),t()(),e(117,"div",11)(118,"h3"),a(119,"Ant\xE9c\xE9dents familiaux"),t(),e(120,"p"),a(121,"Maladies pr\xE9sentes dans la famille du patient"),t()()(),e(122,"div",33)(123,"label",40),m(124,"mat-checkbox",41),e(125,"span"),a(126,"Diab\xE8te (parent)"),t()(),e(127,"label",40),m(128,"mat-checkbox",42),e(129,"span"),a(130,"Cancer (parent)"),t()(),e(131,"label",40),m(132,"mat-checkbox",43),e(133,"span"),a(134,"Hypertension (parent)"),t()(),e(135,"label",40),m(136,"mat-checkbox",44),e(137,"span"),a(138,"Maladies cardiaques (parent)"),t()()(),e(139,"div",45)(140,"div",10)(141,"mat-icon"),a(142,"warning_amber"),t()(),e(143,"div",11)(144,"h3"),a(145,"Allergies et intol\xE9rances"),t(),e(146,"p"),a(147,"S\xE9parez les allergies par une virgule"),t()()(),e(148,"mat-form-field",35)(149,"mat-label"),a(150,"Allergies connues"),t(),e(151,"textarea",46),a(152,"              "),t()(),e(153,"div",29)(154,"button",37)(155,"mat-icon"),a(156,"arrow_back"),t(),a(157," Pr\xE9c\xE9dent "),t(),e(158,"button",38),a(159," Suivant "),e(160,"mat-icon"),a(161,"arrow_forward"),t()()()()(),e(162,"mat-step",47)(163,"form",8)(164,"div",9)(165,"div",10)(166,"mat-icon"),a(167,"self_improvement"),t()(),e(168,"div",11)(169,"h3"),a(170,"Mode de vie"),t(),e(171,"p"),a(172,"Habitudes et informations compl\xE9mentaires"),t()()(),e(173,"div",48)(174,"label",49),m(175,"mat-checkbox",50),e(176,"span"),a(177,"Fumeur"),t()(),e(178,"label",49),m(179,"mat-checkbox",51),e(180,"span"),a(181,"Consommation d'alcool"),t()()(),e(182,"div",52)(183,"mat-form-field",13)(184,"mat-label"),a(185,"Activit\xE9 physique"),t(),e(186,"mat-select",53)(187,"mat-option",54),a(188,"Aucune"),t(),e(189,"mat-option",55),a(190,"Mod\xE9r\xE9e"),t(),e(191,"mat-option",56),a(192,"Intense"),t()()(),e(193,"mat-form-field",13)(194,"mat-label"),a(195,"Profession"),t(),m(196,"input",57),t()(),e(197,"mat-form-field",35)(198,"mat-label"),a(199,"Notes compl\xE9mentaires"),t(),e(200,"textarea",58),a(201,"              "),t()(),e(202,"div",29)(203,"button",37)(204,"mat-icon"),a(205,"arrow_back"),t(),a(206," Pr\xE9c\xE9dent "),t(),e(207,"button",59),k("click",function(){return c.soumettre()}),S(208,xt,1,0,"mat-spinner",60)(209,_t,2,0,"mat-icon",61),e(210,"span"),a(211),t()()()()()()()()()),n&2&&(r(14),d("stepControl",c.etape1),r(),d("formGroup",c.etape1),r(66),d("disabled",c.etape1.invalid),r(4),d("stepControl",c.etape2),r(),d("formGroup",c.etape2),r(11),d("ngForOf",$(24,kt,[b(14,ct),b(15,ot),b(16,rt),b(17,mt),b(18,dt),b(19,lt),b(20,st),b(21,ht),b(22,bt),b(23,pt)])),r(14),d("stepControl",c.etape3),r(),d("formGroup",c.etape3),r(50),d("stepControl",c.etape4),r(),d("formGroup",c.etape4),r(44),d("disabled",c.chargement),r(),d("ngIf",c.chargement),r(),d("ngIf",!c.chargement),r(2),Q(" ",c.chargement?"Cr\xE9ation...":"Cr\xE9er le dossier"," "))},dependencies:[te,Y,ee,he,me,ie,oe,re,le,de,ve,fe,xe,_e,ye,ge,Le,Ge,Re,Qe,O,Ie,Me,Se,Fe,we,Ve,Ne,Ae,Te,ze,De,qe,Xe,Oe,Pe],styles:[".anamnese-container[_ngcontent-%COMP%]{min-height:100vh;background:var(--bg)}.page-header[_ngcontent-%COMP%]{background:var(--surface);border-bottom:1px solid var(--border);padding:0 2rem;height:64px;display:flex;align-items:center;gap:16px;box-shadow:var(--shadow-sm);position:sticky;top:0;z-index:100}.page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:18px;font-weight:600;color:var(--text-primary);margin:0 0 2px}.page-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:13px;color:var(--text-secondary);margin:0}.anamnese-main[_ngcontent-%COMP%]{max-width:800px;margin:0 auto;padding:2rem}.stepper-wrapper[_ngcontent-%COMP%]{background:var(--surface);border-radius:var(--radius-xl);border:1px solid var(--border);box-shadow:var(--shadow-md);overflow:hidden;padding:2rem}.section-header[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px;margin-bottom:1.5rem;padding-bottom:1rem;border-bottom:2px solid var(--primary-soft)}.section-header[_ngcontent-%COMP%]   .section-icon[_ngcontent-%COMP%]{width:40px;height:40px;border-radius:var(--radius-md);background:var(--primary-soft);display:flex;align-items:center;justify-content:center;flex-shrink:0}.section-header[_ngcontent-%COMP%]   .section-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:var(--primary);font-size:20px;width:20px;height:20px}.section-header[_ngcontent-%COMP%]   .section-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font-size:16px;font-weight:600;color:var(--text-primary);margin:0 0 2px}.section-header[_ngcontent-%COMP%]   .section-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:13px;color:var(--text-secondary);margin:0}.field-row[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:8px}@media(max-width:600px){.field-row[_ngcontent-%COMP%]{grid-template-columns:1fr}}.check-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:1.5rem}@media(max-width:600px){.check-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.check-item-card[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;padding:12px 16px;border-radius:var(--radius-md);border:1.5px solid var(--border);background:var(--surface);cursor:pointer;transition:all .2s ease}.check-item-card[_ngcontent-%COMP%]:hover{border-color:var(--primary-light);background:var(--primary-soft)}.check-item-card[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%]{pointer-events:none}.check-item-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:14px;color:var(--text-primary);font-weight:500}.check-row[_ngcontent-%COMP%]{display:flex;gap:1.5rem;margin-bottom:1rem;flex-wrap:wrap}.step-actions[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--border)}.btn-submit[_ngcontent-%COMP%]{height:48px!important;padding:0 32px!important;font-size:15px!important;display:flex!important;align-items:center;gap:8px}"]})};export{Ze as AnamneseForm};
