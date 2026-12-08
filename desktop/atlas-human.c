#define _POSIX_C_SOURCE 200809L
#define _XOPEN_SOURCE 700
#include <errno.h>
#include <limits.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/stat.h>
#include <unistd.h>

/*
 * Stable public GTK 3, GLib/GIO and WebKitGTK 4.1 ABI declarations.
 * Opaque object types keep this small launcher's build independent of
 * distribution-specific GTK header paths. Linking still checks symbols.
 */
typedef int gboolean;
typedef unsigned long gtype;
typedef long gssize;
typedef struct GError { unsigned int domain; int code; char *message; } GError;
typedef struct GApplication GApplication;
typedef struct GtkApplication GtkApplication;
typedef struct GtkWidget GtkWidget;
typedef struct GInputStream GInputStream;
typedef struct WebKitWebContext WebKitWebContext;
typedef struct WebKitSecurityManager WebKitSecurityManager;
typedef struct WebKitWebView WebKitWebView;
typedef struct WebKitSettings WebKitSettings;
typedef struct WebKitURISchemeRequest WebKitURISchemeRequest;
typedef struct WebKitPolicyDecision WebKitPolicyDecision;
typedef struct WebKitNavigationPolicyDecision WebKitNavigationPolicyDecision;
typedef struct WebKitNavigationAction WebKitNavigationAction;
typedef struct WebKitURIRequest WebKitURIRequest;
typedef struct GAsyncResult GAsyncResult;
typedef struct JSCValue JSCValue;
typedef void (*Callback)(void);
extern unsigned long g_signal_connect_data(void *,const char *,Callback,void *,void *,int);
extern int g_application_run(GApplication *,int,char **);
extern void g_application_quit(GApplication *);
extern unsigned int g_timeout_add(unsigned int,gboolean (*)(void *),void *);
extern void g_object_unref(void *);
extern void g_free(void *);
extern gboolean g_file_get_contents(const char *,char **,size_t *,GError **);
extern void g_error_free(GError *);
extern GInputStream *g_memory_input_stream_new_from_data(const void *,gssize,void (*)(void *));
extern gboolean g_app_info_launch_default_for_uri(const char *,void *,GError **);
extern GtkApplication *gtk_application_new(const char *,int);
extern GtkWidget *gtk_application_window_new(GtkApplication *);
extern void gtk_window_set_title(void *,const char *);
extern void gtk_window_set_default_size(void *,int,int);
extern void gtk_window_set_icon_name(void *,const char *);
extern void gtk_window_present(void *);
extern void gtk_container_add(void *,GtkWidget *);
extern void gtk_widget_show_all(GtkWidget *);
extern WebKitWebContext *webkit_web_context_get_default(void);
extern WebKitSecurityManager *webkit_web_context_get_security_manager(WebKitWebContext *);
extern void webkit_security_manager_register_uri_scheme_as_secure(WebKitSecurityManager *,const char *);
extern void webkit_security_manager_register_uri_scheme_as_cors_enabled(WebKitSecurityManager *,const char *);
extern void webkit_web_context_register_uri_scheme(WebKitWebContext *,const char *,void (*)(WebKitURISchemeRequest *,void *),void *,void (*)(void *));
extern const char *webkit_uri_scheme_request_get_uri(WebKitURISchemeRequest *);
extern void webkit_uri_scheme_request_finish(WebKitURISchemeRequest *,GInputStream *,gssize,const char *);
extern GtkWidget *webkit_web_view_new_with_context(WebKitWebContext *);
extern WebKitSettings *webkit_web_view_get_settings(WebKitWebView *);
extern void webkit_settings_set_enable_webgl(WebKitSettings *,gboolean);
extern void webkit_settings_set_enable_page_cache(WebKitSettings *,gboolean);
extern void webkit_web_view_load_uri(WebKitWebView *,const char *);
extern WebKitNavigationAction *webkit_navigation_policy_decision_get_navigation_action(WebKitNavigationPolicyDecision *);
extern WebKitURIRequest *webkit_navigation_action_get_request(WebKitNavigationAction *);
extern gboolean webkit_navigation_action_is_user_gesture(WebKitNavigationAction *);
extern const char *webkit_uri_request_get_uri(WebKitURIRequest *);
extern void webkit_policy_decision_ignore(WebKitPolicyDecision *);
extern void webkit_web_view_evaluate_javascript(WebKitWebView *,const char *,gssize,const char *,const char *,void *,void (*)(void *,GAsyncResult *,void *),void *);
extern JSCValue *webkit_web_view_evaluate_javascript_finish(WebKitWebView *,GAsyncResult *,GError **);
extern char *jsc_value_to_string(JSCValue *);

static const char origin[] = "atlas://app/";
static char asset_dir[PATH_MAX];
static GtkWidget *window;
static bool smoke_mode,smoke_pending;
static int smoke_result=3,smoke_ticks;
static GApplication *smoke_application;
static void smoke_eval(void *view,GAsyncResult *result,void *data){
 (void)data;
 GError *error=NULL;
 JSCValue *value=webkit_web_view_evaluate_javascript_finish(view,result,&error);
 if(value){
  char *text=jsc_value_to_string(value);
  if(text&&smoke_ticks%8==0)fprintf(stderr,"Native readiness: %s\n",text);
  if(text&&!strcmp(text,"ready")){
   puts("Native window rendered the bundled 3D scene and initialized the workbench.");
   smoke_result=0;g_application_quit(smoke_application);
  }
  if(text)g_free(text);
  g_object_unref(value);
 }
 if(error)g_error_free(error);
 smoke_pending=false;
}
static gboolean smoke_poll(void *widget){
 static const char readiness[]="(() => {const s=document.getElementById('shown'), c=document.querySelector('#stage canvas'), m=document.getElementById('message'); if(s&&c&&c.width>1&&m?.hidden&&s.textContent.includes('76 shown'))return 'ready'; return document.title+' | '+(s?.textContent||'no status')+' | '+(m?.textContent||'no message');})()";
 if(++smoke_ticks>80){fputs("Native viewer did not become ready.\n",stderr);g_application_quit(smoke_application);return 0;}
 if(!smoke_pending){smoke_pending=true;webkit_web_view_evaluate_javascript(widget,readiness,-1,NULL,NULL,NULL,smoke_eval,NULL);}
 return smoke_result!=0;
}

static bool inside_app(const char *uri) { return uri && strncmp(uri,origin,sizeof origin-1)==0; }
static const char *bundle_path(const char *uri) {
 if(!inside_app(uri)) return NULL;
 const char *p=uri+sizeof origin-1;
 if(!*p) return "index.html";
 /* Our own static asset names are ASCII. Reject escapes, queries,
    parent components, backslashes, and paths outside the package. */
 if(*p=='/' || strstr(p,"..")) return NULL;
 for(const unsigned char *c=(const unsigned char *)p;*c;c++)
  if(!strchr("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-.",*c)) return NULL;
 return p;
}
static const char *mime(const char *p) {
 const char *end=strrchr(p,'.');
 if(!end)return "application/octet-stream";
 if(!strcmp(end,".html"))return "text/html; charset=utf-8";
 if(!strcmp(end,".js"))return "text/javascript; charset=utf-8";
 if(!strcmp(end,".css"))return "text/css; charset=utf-8";
 if(!strcmp(end,".json"))return "application/json";
 if(!strcmp(end,".glb"))return "model/gltf-binary";
 if(!strcmp(end,".svg"))return "image/svg+xml";
 if(!strcmp(end,".png"))return "image/png";
 if(!strcmp(end,".md")||!strcmp(end,".txt"))return "text/plain; charset=utf-8";
 return "application/octet-stream";
}
static bool join(char *out,size_t cap,const char *root,const char *relative) {
 int n=snprintf(out,cap,"%s/%s",root,relative);
 return n>=0&&(size_t)n<cap;
}
static void serve(WebKitURISchemeRequest *request,void *data) {
 (void)data;
 const char *relative=bundle_path(webkit_uri_scheme_request_get_uri(request));
 char path[PATH_MAX],resolved[PATH_MAX],*contents=NULL;size_t length=0;
 size_t root_len=strlen(asset_dir);
 if(relative && join(path,sizeof path,asset_dir,relative) && realpath(path,resolved)
    && !strncmp(resolved,asset_dir,root_len) && resolved[root_len]=='/'
    && g_file_get_contents(resolved,&contents,&length,NULL)) {
  GInputStream *stream=g_memory_input_stream_new_from_data(contents,(gssize)length,g_free);
  webkit_uri_scheme_request_finish(request,stream,(gssize)length,mime(relative));
  g_object_unref(stream);
 } else {
  static const char message[]="Atlas Human: the requested resource is not available.";
  GInputStream *stream=g_memory_input_stream_new_from_data(message,sizeof message-1,NULL);
  webkit_uri_scheme_request_finish(request,stream,sizeof message-1,"text/plain; charset=utf-8");
  g_object_unref(stream);
 }
}
static gboolean policy(WebKitWebView *view,WebKitPolicyDecision *decision,int type,void *data) {
 (void)data;
 /* 0: navigation; 1: new window; 2: response. */
 if(type!=0&&type!=1)return 0;
 WebKitNavigationAction *action=webkit_navigation_policy_decision_get_navigation_action((WebKitNavigationPolicyDecision *)decision);
 const char *uri=webkit_uri_request_get_uri(webkit_navigation_action_get_request(action));
 if(inside_app(uri)){
  if(type==0)return 0;
  webkit_web_view_load_uri(view,uri);
 }else if(uri && !strncmp(uri,"https://",8) && webkit_navigation_action_is_user_gesture(action)){
  GError *error=NULL;
  if(!g_app_info_launch_default_for_uri(uri,NULL,&error)&&error){fprintf(stderr,"Could not open reference: %s\n",error->message);g_error_free(error);}
 }
 webkit_policy_decision_ignore(decision);return 1;
}
static void window_destroy(GtkWidget *widget,void *data) {(void)widget;(void)data;window=NULL;}
static void activate(GtkApplication *app,void *data) {
 (void)data;
 if(window){gtk_window_present(window);return;}
 WebKitWebContext *context=webkit_web_context_get_default();
 static bool registered;
 if(!registered){
  WebKitSecurityManager *sm=webkit_web_context_get_security_manager(context);
  webkit_security_manager_register_uri_scheme_as_secure(sm,"atlas");
  webkit_security_manager_register_uri_scheme_as_cors_enabled(sm,"atlas");
  webkit_web_context_register_uri_scheme(context,"atlas",serve,NULL,NULL);
  registered=true;
 }
 window=gtk_application_window_new(app);
 gtk_window_set_title(window,"Atlas Human");
 gtk_window_set_default_size(window,1330,870);
 gtk_window_set_icon_name(window,"atlas-human");
 GtkWidget *webview=webkit_web_view_new_with_context(context);
 WebKitSettings *settings=webkit_web_view_get_settings((WebKitWebView *)webview);
 webkit_settings_set_enable_webgl(settings,1);
 webkit_settings_set_enable_page_cache(settings,0);
 gtk_container_add(window,webview);
 g_signal_connect_data(window,"destroy",(Callback)window_destroy,NULL,NULL,0);
 g_signal_connect_data(webview,"decide-policy",(Callback)policy,NULL,NULL,0);
 webkit_web_view_load_uri((WebKitWebView *)webview,"atlas://app/index.html");
 gtk_widget_show_all(window);
 if(smoke_mode){smoke_application=(GApplication *)app;g_timeout_add(500,smoke_poll,webview);}
}
static bool configure_assets(const char *override){
 if(override)return realpath(override,asset_dir)!=NULL;
 char exe[PATH_MAX],candidate[PATH_MAX];
 ssize_t n=readlink("/proc/self/exe",exe,sizeof exe-1);
 if(n<1 || (size_t)n>=sizeof exe-1)return false;
 exe[n]='\0';char *tail=strrchr(exe,'/');
 if(!tail)return false;
 *tail='\0';
 return join(candidate,sizeof candidate,exe,"assets")&&realpath(candidate,asset_dir);
}
static bool verify_assets(void){
 static const char *files[]={"index.html","atlas.js","scene.js","app-icon-192.png","assets/anatomy/manifest.json","assets/three/build/three.module.js","assets/anatomy/cardiovascular.glb","assets/anatomy/digestive.glb","assets/anatomy/integumentary.glb","assets/anatomy/muscular.glb","assets/anatomy/nervous.glb","assets/anatomy/other.glb","assets/anatomy/respiratory.glb","assets/anatomy/skeletal.glb","assets/anatomy/urinary.glb"};
 char path[PATH_MAX];
 for(size_t i=0;i<sizeof files/sizeof files[0];i++){
  struct stat st;
  if(!join(path,sizeof path,asset_dir,files[i])||stat(path,&st)||!S_ISREG(st.st_mode)||st.st_size<1){fprintf(stderr,"Missing resource: %s\n",files[i]);return false;}
  if(strstr(files[i],".glb")){
   FILE *f=fopen(path,"rb");char magic[4];bool ok=f&&fread(magic,1,4,f)==4&&!memcmp(magic,"glTF",4);if(f)fclose(f);
   if(!ok){fprintf(stderr,"Invalid GLB: %s\n",files[i]);return false;}
  }
 }
 if(!bundle_path("atlas://app/atlas.js") || bundle_path("atlas://app/../orphan")
    || bundle_path("atlas://app/%2e%2e/secrets") || bundle_path("atlas://else/index.html")
    || bundle_path("https://example.com/index.html"))return false;
 printf("Native bundle verified: WebKitGTK workbench and nine local model files.\n");
 return true;
}
int main(int argc,char **argv){
 bool check=false;
 const char *override=NULL;
 for(int i=1;i<argc;i++){
  if(!strcmp(argv[i],"--verify-assets"))check=true;
  else if(!strcmp(argv[i],"--smoke-test"))smoke_mode=true;
  else if(!strcmp(argv[i],"--assets")&&i+1<argc)override=argv[++i];
  else if(!strcmp(argv[i],"--help")){puts("Usage: atlas-human [--verify-assets | --smoke-test] [--assets directory]");return 0;}
  else {fprintf(stderr,"Unknown option: %s\n",argv[i]);return 2;}
 }
 if(!configure_assets(override)){fputs("Atlas Human cannot find its local assets.\n",stderr);return 1;}
 if(check)return verify_assets()?0:1;
 GtkApplication *app=gtk_application_new("io.github.tbwcheatwood_hue.AtlasHuman",0);
 g_signal_connect_data(app,"activate",(Callback)activate,NULL,NULL,0);
 char *args[]={argv[0],NULL};int result=g_application_run((GApplication *)app,1,args);
 g_object_unref(app);return smoke_mode?smoke_result:result;
}
